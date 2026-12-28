"""Builds the three OpenAPI 3.1 contract files of Suraksha Mitra from one compact list of operations.
Run: python docs/openapi/_build/make_contract.py   (then check_contract.py, render_openapi_page.py)
Contract IDs are permanent: never renumber; append new numbers at the end of an area."""
import json, os, re
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BLUE = lambda s: '{blue}' + s + '{/blue}'

# ---------- shared components ----------
def components(audience):
    err = lambda code, d: {'description': d, 'headers': {'X-Request-Id': {'$ref': '#/components/headers/XRequestId'}},
                           'content': {'application/json': {'schema': {'$ref': '#/components/schemas/Error'}}}}
    sec = {'cookieAuth': {'type': 'apiKey', 'in': 'cookie', 'name': 'access_token', 'description': 'Signed access token in a secure, http-only, SameSite cookie. ' + audience + ' The tenant is taken from the token, never from the path or the body.'},
           'refreshCookie': {'type': 'apiKey', 'in': 'cookie', 'name': 'refresh_token', 'description': 'One-time refresh value in a secure, http-only cookie; each use issues a new pair.'}}
    return {
        'securitySchemes': sec,
        'headers': {'XRequestId': {'description': 'Same value as error.requestId; quote it when reporting a problem.', 'schema': {'type': 'string'}},
                    'XRateLimitLimit': {'description': BLUE('Requests allowed in the window (suggested header name)'), 'schema': {'type': 'integer'}},
                    'XRateLimitRemaining': {'description': BLUE('Requests left in the window (suggested header name)'), 'schema': {'type': 'integer'}}},
        'parameters': {
            'IdempotencyKey': {'name': 'Idempotency-Key', 'in': 'header', 'required': True, 'description': 'A new random value for each action. A repeat with the same value returns the first result and has no second effect. ' + BLUE('Kept for 24 hours (suggested)'), 'schema': {'type': 'string', 'minLength': 16, 'maxLength': 64}},
            'Limit': {'name': 'limit', 'in': 'query', 'description': 'Items per page. ' + BLUE('Default 20, maximum 100 (suggested)'), 'schema': {'type': 'integer', 'minimum': 1, 'maximum': 100, 'default': 20}},
            'Cursor': {'name': 'cursor', 'in': 'query', 'description': 'Opaque value from meta.nextCursor of the previous page.', 'schema': {'type': 'string'}},
            'Search': {'name': 'search', 'in': 'query', 'description': 'Search text; matches the fields named in the operation.', 'schema': {'type': 'string', 'maxLength': 100}}},
        'schemas': {
            'Error': {'type': 'object', 'required': ['error'], 'properties': {'error': {'type': 'object', 'required': ['code', 'message', 'requestId'], 'properties': {
                'code': {'type': 'string', 'description': 'A fixed code for each cause, upper snake case, for example VALIDATION_FAILED.'},
                'message': {'type': 'string', 'description': 'Plain language; never a stack, path, query or library name.'},
                'requestId': {'type': 'string'},
                'fields': {'type': 'array', 'description': 'On validation errors only.', 'items': {'type': 'object', 'required': ['name', 'message'], 'properties': {'name': {'type': 'string'}, 'message': {'type': 'string'}}}}}}}},
            'Meta': {'type': 'object', 'properties': {'requestId': {'type': 'string'}, 'nextCursor': {'type': ['string', 'null']}, 'total': {'type': 'integer', 'description': 'Total items for the current search and filters (lists only).'}}},
            'Envelope': {'type': 'object', 'required': ['data'], 'properties': {'data': {'description': 'The result; the shape is in the operation.'}, 'meta': {'$ref': '#/components/schemas/Meta'}}},
            'JobAccepted': {'type': 'object', 'required': ['data'], 'properties': {'data': {'type': 'object', 'required': ['jobId'], 'properties': {'jobId': {'type': 'string'}, 'statusPath': {'type': 'string'}}}}},
        },
        'responses': {
            'BadRequest': err(400, 'The request could not be read.'), 'Unauthorized': err(401, 'Not signed in, or the token or code is not valid.'),
            'Forbidden': err(403, 'Signed in but not allowed (role, tenant, dealer or suspended tenant).'), 'NotFound': err(404, 'Not found, or not visible to this caller.'),
            'Conflict': err(409, 'The state does not allow this (for example a repeat that is not allowed).'), 'PayloadTooLarge': err(413, 'The body or file is too large.'),
            'ValidationFailed': err(422, 'A field is wrong; error.fields names each one and nothing is saved.'), 'TooManyRequests': err(429, 'A rate limit was passed; try later.'),
            'ServerError': err(500, 'Something went wrong on our side; no detail is returned.'), 'ServiceUnavailable': err(503, 'Not ready or a provider is not reachable.')}}

STD = {'400': 'BadRequest', '401': 'Unauthorized', '403': 'Forbidden', '404': 'NotFound', '409': 'Conflict', '413': 'PayloadTooLarge', '422': 'ValidationFailed', '429': 'TooManyRequests', '503': 'ServiceUnavailable'}
def ref(n): return {'$ref': '#/components/responses/' + n}

def build(info, base, ops, audience, tags, extra_schemas=None, webhooks=None):
    paths = {}; ids = set()
    for o in ops:
        area, nn = o['id']
        cid = f'API-{area}-{nn:02d}'; assert cid not in ids, cid; ids.add(cid)
        m = o['m'].lower(); path = o['p']
        op = {'operationId': o['op'], 'tags': [o['tag']], 'summary': o['s'], 'description': o['d'],
              'x-contract-id': cid, 'x-frd': o['frd'], 'x-status': o.get('status', 'draft')}
        if o.get('wf'): op['x-screens'] = o['wf']
        params = []
        for pp in re.findall(r'\{([a-zA-Z]+)\}', path):
            params.append({'name': pp, 'in': 'path', 'required': True, 'schema': {'type': 'string'}})
        if o.get('list'):
            op['x-list'] = True; params += [{'$ref': '#/components/parameters/Limit'}, {'$ref': '#/components/parameters/Cursor'}, {'$ref': '#/components/parameters/Search'}]
            for q in o.get('filters', []): params.append({'name': q, 'in': 'query', 'schema': {'type': 'string'}, 'description': 'Filter.'})
        for q in o.get('query', []): params.append({'name': q[0], 'in': 'query', 'required': q[2] if len(q) > 2 else False, 'schema': {'type': 'string'}, 'description': q[1]})
        if m in ('post', 'put', 'patch'): params.append({'$ref': '#/components/parameters/IdempotencyKey'})
        if params: op['parameters'] = params
        if o.get('public'):
            op['security'] = []; op['x-public'] = True; op['description'] += ' Public: ' + o['public']
        elif o.get('refresh'): op['security'] = [{'refreshCookie': []}]
        else: op['security'] = [{'cookieAuth': []}]
        if o.get('asyn'):
            op['x-async'] = True; ok = {'202': {'description': 'Accepted; the work runs in the background.', 'content': {'application/json': {'schema': {'$ref': '#/components/schemas/JobAccepted'}}}}}
        else:
            code = o.get('ok', '200'); sch = o.get('resp') or {'$ref': '#/components/schemas/Envelope'}
            ok = {code: {'description': o.get('okd', 'Success.'), 'content': {'application/json': {'schema': sch}}} if code != '204' else {'description': o.get('okd', 'Done.')}}
        if o.get('req'): op['requestBody'] = {'required': True, 'content': {'application/json': {'schema': o['req']}}}
        if o.get('body_upload'): op['requestBody'] = {'required': True, 'content': {'multipart/form-data': {'schema': {'type': 'object', 'properties': {'file': {'type': 'string', 'format': 'binary'}}}}}}
        resp = dict(ok)
        errs = o.get('errs', ['400', '401', '403', '404', '422', '429'] if not o.get('public') else ['400', '404', '422', '429'])
        if m in ('post', 'put', 'patch', 'delete') and '409' not in errs and o.get('conflict', True): errs = errs + ['409']
        if o.get('public'): errs = [e for e in errs if e not in ('401', '403')]
        for e in errs:
            if e in STD and not (e == '404' and m == 'post' and not re.search(r'\{', path)): resp[e] = ref(STD[e])
        if '401' not in resp and not o.get('public'): resp['401'] = ref('Unauthorized')
        resp['default'] = ref('ServerError')
        if o.get('body_upload') or o.get('big'): resp['413'] = ref('PayloadTooLarge')
        op['responses'] = resp
        if o.get('deprecated'): op['deprecated'] = True
        paths.setdefault(path if o.get('abs') else base + path, {})[m] = op
    sch = components(audience); sch['schemas'].update(extra_schemas or {})
    doc = {'openapi': '3.1.0', 'info': info, 'tags': tags, 'paths': paths, 'components': sch}
    if webhooks: doc['webhooks'] = webhooks
    return doc

def O(area, nn, m, p, op, s, d, frd, wf=None, tag=None, **k):
    return dict(id=(area, nn), m=m, p=p, op=op, s=s, d=d, frd=frd, wf=wf, tag=tag, **k)

# ---------- shared request and response shapes for the operations that are detailed now ----------
S = {}
S['RegisterRequest'] = {'type': 'object', 'required': ['name', 'mobile', 'dealerToken', 'consent'], 'properties': {
    'name': {'type': 'string', 'minLength': 2, 'maxLength': 80}, 'mobile': {'type': 'string', 'pattern': r'^\+?[0-9]{10,13}$', 'description': 'Mobile number with or without +91.'},
    'dealerToken': {'type': 'string', 'description': 'The signed value in the QR-code address; it fixes the tenant and the dealer.'},
    'language': {'type': 'string', 'enum': ['en', 'hi']}, 'consent': {'$ref': '#/components/schemas/ConsentChoices'}}}
S['ConsentChoices'] = {'type': 'object', 'required': ['learningRecord'], 'properties': {'learningRecord': {'type': 'boolean', 'const': True, 'description': 'Needed for the programme; always true.'}, 'messages': {'type': 'boolean'}, 'improveLessons': {'type': 'boolean'}}}
S['CodeRequest'] = {'type': 'object', 'required': ['registrationId'], 'properties': {'registrationId': {'type': 'string', 'description': 'From the register call.'}}}
S['CodeRequested'] = {'type': 'object', 'required': ['data'], 'properties': {'data': {'type': 'object', 'required': ['resendAfterSeconds', 'maskedMobile'], 'properties': {'resendAfterSeconds': {'type': 'integer', 'description': BLUE('30 (suggested)')}, 'maskedMobile': {'type': 'string', 'examples': ['+91 98XXXX4821']}}}}}
S['CodeVerify'] = {'type': 'object', 'required': ['registrationId', 'code'], 'properties': {'registrationId': {'type': 'string'}, 'code': {'type': 'string', 'pattern': '^[0-9]{6}$'}}}
S['SignedIn'] = {'type': 'object', 'required': ['data'], 'properties': {'data': {'type': 'object', 'required': ['customerId', 'name', 'language', 'idleSeconds'], 'properties': {'customerId': {'type': 'string'}, 'name': {'type': 'string'}, 'language': {'type': 'string', 'enum': ['en', 'hi']}, 'idleSeconds': {'type': 'integer', 'description': 'Idle time before the notice; the tenant sets it.'}, 'noticeSeconds': {'type': 'integer'}, 'returning': {'type': 'boolean'}}}}}
S['SubmitRequest'] = {'type': 'object', 'required': ['answers'], 'properties': {'answers': {'type': 'array', 'description': 'One entry per question of the attempt; a skipped question has optionId null and counts as wrong.', 'items': {'type': 'object', 'required': ['questionId'], 'properties': {'questionId': {'type': 'string'}, 'optionId': {'type': ['string', 'null']}}}}}}
S['QuizResult'] = {'type': 'object', 'required': ['data'], 'properties': {'data': {'type': 'object', 'required': ['correct', 'total', 'passed', 'passMark'], 'properties': {'correct': {'type': 'integer'}, 'wrong': {'type': 'integer'}, 'skipped': {'type': 'integer'}, 'total': {'type': 'integer'}, 'passMark': {'type': 'integer'}, 'passed': {'type': 'boolean'}, 'lessonsToRevisit': {'type': 'array', 'items': {'type': 'object', 'properties': {'lessonId': {'type': 'string'}, 'title': {'type': 'string'}}}}, 'certificate': {'type': ['object', 'null'], 'properties': {'certificateId': {'type': 'string'}, 'serial': {'type': 'string'}}}}}}}
S['AskText'] = {'type': 'object', 'required': ['text', 'language'], 'properties': {'text': {'type': 'string', 'maxLength': 300, 'description': 'At most the tenant limit (default 300 characters, FR-056).'}, 'language': {'type': 'string', 'enum': ['en', 'hi']}, 'chipId': {'type': ['string', 'null'], 'description': 'Set when the customer taps a suggested question.'}}}
S['AssistantAnswer'] = {'type': 'object', 'required': ['data'], 'properties': {'data': {'type': 'object', 'required': ['kind'], 'properties': {
    'kind': {'type': 'string', 'enum': ['approved', 'model', 'outside-guardrails', 'empty', 'too-long', 'unreadable', 'rude', 'needs-a-person', 'wrong-language'], 'description': 'What happened; the front end shows the tenant message for every kind except approved and model.'},
    'text': {'type': 'string'}, 'label': {'type': ['string', 'null'], 'description': 'For example "Agent response" on a model answer.'}, 'videoAddress': {'type': ['string', 'null'], 'description': 'Signed, time-limited address; null for a model answer.'}, 'messageKey': {'type': ['string', 'null']},
    'question': {'type': 'string', 'description': 'API-AST-04 only: the words heard in the clip.'},
    'suggestions': {'type': 'array', 'description': "Questions to tap, after the tenant's number of outside or rude messages.", 'items': {'type': 'object', 'required': ['chipId', 'text'], 'properties': {'chipId': {'type': 'string'}, 'text': {'type': 'string'}}}}}}}}
S['PublicCertificate'] = {'type': 'object', 'required': ['data'], 'properties': {'data': {'type': 'object', 'required': ['valid'], 'properties': {'valid': {'type': 'boolean'}, 'holder': {'type': 'string', 'description': 'First name and last initial only, for example Amit V.'}, 'issuedOn': {'type': 'string', 'format': 'date'}, 'issuer': {'type': 'string'}, 'programme': {'type': 'string'}}}}}
S['SignInRequest'] = {'type': 'object', 'required': ['email', 'password'], 'properties': {'email': {'type': 'string', 'format': 'email'}, 'password': {'type': 'string', 'minLength': 12, 'maxLength': 128}}}
J = lambda name: {'$ref': '#/components/schemas/' + name}

# ================= CUSTOMER API =================
C = []
a = C.append
a(O('AUTH', 1, 'POST', '/auth/register', 'registerCustomer', 'Register with name, mobile number and consent', 'In plain words: the customer gives a name and mobile number and chooses what they agree to; nothing is stored as a customer until the code is checked. Records the consent choices.', ['FR-011', 'FR-015'], ['WF-02', 'WF-03'], 'Identity', public='no account exists yet; the signed dealer token fixes the tenant. Rate limited.', status='detailed', req=J('RegisterRequest'), resp={'type': 'object', 'required': ['data'], 'properties': {'data': {'type': 'object', 'properties': {'registrationId': {'type': 'string'}, 'alreadyRegistered': {'type': 'boolean'}}}}}, ok='201', okd='Registration started.'))
a(O('AUTH', 2, 'POST', '/auth/code/request', 'requestCode', 'Send the one-time code', 'In plain words: sends a six-digit code by text message. Limits: ' + BLUE('5 requests an hour for a number, 30 seconds between requests (suggested)') + '.', ['FR-011'], ['WF-04'], 'Identity', public='the customer has no session yet; rate limited and neutral answers.', status='detailed', req=J('CodeRequest'), resp=J('CodeRequested'), okd='Code sent.'))
a(O('AUTH', 3, 'POST', '/auth/code/verify', 'verifyCode', 'Check the code and start the session', 'In plain words: checks the code (single use, ' + BLUE('valid 5 minutes, 5 tries (suggested)') + '), creates the customer on first sign-in, sets the access and refresh cookies and starts the session.', ['FR-011', 'FR-012', 'FR-013'], ['WF-04'], 'Identity', public='this call creates the session.', status='detailed', req=J('CodeVerify'), resp=J('SignedIn'), okd='Signed in; cookies set.'))
a(O('AUTH', 4, 'POST', '/auth/token/refresh', 'refreshToken', 'Renew the access token', 'In plain words: swaps the one-time refresh value for a new pair; a value used twice ends the whole session.', ['FR-009', 'FR-012'], None, 'Identity', refresh=True, ok='204', okd='New cookies set.'))
a(O('AUTH', 5, 'POST', '/auth/session/end', 'endSession', 'End the session (Exit session)', 'In plain words: ends the session on the server and removes it from the active list.', ['FR-012'], ['WF-20', 'WF-21', 'WF-22'], 'Identity', ok='204', okd='Session ended.'))
a(O('AUTH', 6, 'GET', '/auth/session', 'getSession', 'Session state and idle timers', 'In plain words: who is signed in, the language and the idle and notice times for the "Are you still there" notice.', ['FR-012', 'FR-013'], ['WF-21'], 'Identity'))
a(O('AUTH', 7, 'POST', '/auth/consent/withdraw', 'withdrawConsent', 'Withdraw consent', 'In plain words: the customer withdraws the optional choices (or all); the record keeps who, what and when.', ['FR-015'], ['WF-20'], 'Identity', req={'type': 'object', 'properties': {'messages': {'type': 'boolean'}, 'improveLessons': {'type': 'boolean'}}}))
a(O('AUTH', 8, 'GET', '/auth/consent-notice', 'getConsentNotice', 'Consent text and choices', 'In plain words: the short notice, the choices and the link to the full text, in the chosen language.', ['FR-015'], ['WF-03'], 'Identity', public='shown before any sign-in.', query=[('language', 'en or hi')]))
a(O('AUTH', 9, 'GET', '/auth/entry', 'getEntry', 'Resolve the QR code', 'In plain words: reads the signed dealer token and returns the tenant look, the dealer name and the languages for the welcome screen. A deactivated dealer returns the dealer-inactive state.', ['FR-003', 'FR-004', 'FR-007'], ['WF-01'], 'Identity', public='the welcome screen is shown before sign-in.', query=[('dealerToken', 'Signed value from the QR-code address', True)]))
a(O('AUTH', 10, 'PATCH', '/auth/profile/language', 'setLanguage', 'Choose the language', 'In plain words: saves English or Hindi for this customer.', ['FR-004', 'FR-011'], ['WF-01', 'WF-20'], 'Identity', req={'type': 'object', 'required': ['language'], 'properties': {'language': {'type': 'string', 'enum': ['en', 'hi']}}}))
a(O('PRG', 1, 'GET', '/programme', 'getProgramme', 'The programme definition', 'In plain words: the stages and lessons of the tenant with the allowed actions. Same for every customer of the tenant; cached by version and ETag. No customer state.', ['FR-022', 'FR-004'], ['WF-05'], 'Programme'))
a(O('PRG', 2, 'GET', '/programme/progress', 'getProgress', 'My progress', 'In plain words: done, open, locked and percent for this customer, and the next step. Computed on the server.', ['FR-013', 'FR-022'], ['WF-05', 'WF-20'], 'Programme'))
a(O('PRG', 3, 'GET', '/programme/lessons/{lessonId}', 'getLesson', 'Open a lesson', 'In plain words: the tip with picture, text and clip in the chosen language; a missing clip falls back to the text read aloud.', ['FR-016', 'FR-017', 'FR-018', 'FR-019', 'FR-020', 'FR-021'], ['WF-06', 'WF-07'], 'Programme'))
a(O('PRG', 4, 'PUT', '/programme/lessons/{lessonId}/progress', 'saveLessonProgress', 'Save progress in a lesson', 'In plain words: saves the tip the customer reached or that they skipped; works from any device.', ['FR-013', 'FR-022'], ['WF-06', 'WF-07', 'WF-08'], 'Programme', req={'type': 'object', 'required': ['state'], 'properties': {'state': {'type': 'string', 'enum': ['seen', 'skipped', 'done']}, 'tipIndex': {'type': 'integer'}}}))
a(O('PRG', 5, 'GET', '/programme/vehicle-models', 'listVehicleModels', 'Models for the vehicle tip', 'In plain words: the models the tenant covers, for the model chooser; a model not covered returns the general tips.', ['FR-018', 'FR-047'], ['WF-07'], 'Programme', list=True))
a(O('PRG', 6, 'GET', '/programme/stages/{stageId}/completion', 'getStageCompletion', 'Stage complete summary', 'In plain words: what the customer finished in the stage and what comes next.', ['FR-022'], ['WF-08'], 'Programme'))
a(O('AST', 1, 'POST', '/assistant/window', 'startAssistantWindow', 'Open the conversation window', 'In plain words: returns the welcome message, the first suggested questions and the limits for typing and speaking.', ['FR-054', 'FR-023'], ['WF-09', 'WF-10', 'WF-47'], 'Assistant', ok='200'))
a(O('AST', 2, 'GET', '/assistant/questions', 'listSuggestedQuestions', 'More suggested questions', 'In plain words: the rest of the suggested questions with search and topics.', ['FR-054'], ['WF-10'], 'Assistant', list=True, filters=['topic']))
a(O('AST', 3, 'POST', '/assistant/ask/text', 'askByText', 'Ask by typing', 'In plain words: checks the text (empty, too long, unreadable, rude, outside the guardrails), then answers from approved answers, or from the language model when the tenant allows it.', ['FR-024', 'FR-026', 'FR-056'], ['WF-10'], 'Assistant', status='detailed', req=J('AskText'), resp=J('AssistantAnswer')))
a(O('AST', 4, 'POST', '/assistant/ask/speech', 'askBySpeech', 'Ask by speaking', 'In plain words: a speech clip of at most 30 seconds is turned into text, goes through the same checks as typed text and is then discarded; no audio is stored.', ['FR-025', 'FR-056'], ['WF-10'], 'Assistant', body_upload=True, resp=J('AssistantAnswer')))
a(O('AST', 5, 'GET', '/assistant/answers/{answerId}/video', 'getAnswerVideo', 'Answer video address', 'In plain words: a signed, time-limited address of the recorded answer video.', ['FR-055'], ['WF-10'], 'Assistant'))
a(O('AST', 6, 'GET', '/assistant/messages', 'getAssistantMessages', 'Waiting, guardrail and fallback messages', 'In plain words: the tenant messages for each situation in both languages.', ['FR-056', 'FR-004'], ['WF-10', 'WF-47'], 'Assistant'))
a(O('ASM', 1, 'GET', '/assessment/summary', 'getAssessmentSummary', 'Quiz introduction', 'In plain words: whether the quiz is not started, in progress or already passed, the number of questions and the pass mark.', ['FR-027', 'FR-029'], ['WF-11'], 'Assessment'))
a(O('ASM', 2, 'POST', '/assessment/attempts', 'startAttempt', 'Start or retake the quiz', 'In plain words: draws the questions at random from the published questions of the tenant and starts an attempt. The correct answers are never sent.', ['FR-027'], ['WF-11', 'WF-12'], 'Assessment', ok='201', okd='Attempt started.'))
a(O('ASM', 3, 'GET', '/assessment/attempts/{attemptId}', 'getAttempt', 'The attempt so far', 'In plain words: the questions, the answers given and the skipped ones, for the review screen.', ['FR-027'], ['WF-12', 'WF-13'], 'Assessment'))
a(O('ASM', 4, 'PUT', '/assessment/attempts/{attemptId}/answers/{questionId}', 'saveAnswer', 'Save or skip an answer', 'In plain words: saves the chosen option, or null to skip.', ['FR-027'], ['WF-12'], 'Assessment', req={'type': 'object', 'required': ['optionId'], 'properties': {'optionId': {'type': ['string', 'null']}}}))
a(O('ASM', 5, 'POST', '/assessment/attempts/{attemptId}/submit', 'submitAttempt', 'Submit the quiz', 'In plain words: scores on the server in one step (skipped counts as wrong). If the customer passes and all stages are complete, the certificate is issued in the same step. A double tap scores once.', ['FR-029', 'FR-030'], ['WF-13', 'WF-14', 'WF-15'], 'Assessment', status='detailed', req=J('SubmitRequest'), resp=J('QuizResult')))
a(O('ASM', 6, 'GET', '/assessment/attempts/{attemptId}/result', 'getAttemptResult', 'The result', 'In plain words: the result of a submitted attempt.', ['FR-029'], ['WF-14', 'WF-15'], 'Assessment', resp=J('QuizResult')))
a(O('CRT', 1, 'GET', '/certificates/current', 'getMyCertificate', 'My certificate', 'In plain words: the certificate of this customer, or the not-yet-earned state with what is missing.', ['FR-030'], ['WF-16', 'WF-17', 'WF-19'], 'Certificate'))
a(O('CRT', 2, 'GET', '/certificates/{certificateId}/pdf', 'getCertificatePdf', 'Certificate PDF address', 'In plain words: a signed, time-limited address of the PDF; the file is made by a background job, so it may answer "being prepared".', ['FR-030'], ['WF-17'], 'Certificate'))
a(O('CRT', 3, 'POST', '/certificates/{certificateId}/share', 'shareCertificate', 'Share the certificate', 'In plain words: returns the share text, the picture and the public check link.', ['FR-031'], ['WF-18'], 'Certificate'))
CT = [{'name': n, 'description': d} for n, d in [('Identity', 'Registration, one-time code, session, consent (HLD group Identity)'), ('Programme', 'Stages, lessons and progress'), ('Assistant', 'The avatar conversation window'), ('Assessment', 'The quiz'), ('Certificate', 'The certificate')]]

# ================= PUBLIC API =================
PUBO = []
p = PUBO.append
p(O('PUB', 1, 'GET', '/certificates/{serial}', 'checkCertificate', 'Is this certificate genuine', 'In plain words: answers whether a serial number is a genuine certificate and shows only the first name and last initial, the date and the issuer.', ['FR-030'], ['WF-24'], 'Public check', public='anyone with a certificate must be able to check it. Rate limited; an unknown serial and a mistyped one give the same answer.', status='detailed', resp=J('PublicCertificate'), errs=['404', '429']))
p(O('HLT', 1, 'GET', '/health/live', 'getLiveness', 'Is the program running', 'In plain words: answers 200 while the program runs; used by the load balancer. Returns nothing about the system.', ['FR-010'], None, 'Health', public='used by the load balancer and monitoring; it returns no data.', errs=['503'], abs=True))
p(O('HLT', 2, 'GET', '/health/ready', 'getReadiness', 'Is the program ready', 'In plain words: answers 200 when the database and queue can be reached; 503 otherwise.', ['FR-010'], None, 'Health', public='used by the load balancer and monitoring; it returns no data.', errs=['503'], abs=True))
PT = [{'name': 'Public check', 'description': 'Certificate check page'}, {'name': 'Health', 'description': 'Liveness and readiness'}]

# ================= ADMIN API =================
A = []
b = A.append
sg = 'Staff'
b(O('STA', 1, 'POST', '/auth/sign-in', 'staffSignIn', 'Staff sign-in', 'In plain words: user name and password. ' + BLUE('Five failed attempts lock the account for 15 minutes (suggested)') + '. When a second step is on, the answer says so and the next call is the second step.', ['FR-014', 'FR-001'], ['WF-25', 'WF-41'], 'Staff sign-in', public='this call creates the session.', status='detailed', req=J('SignInRequest'), resp={'type': 'object', 'required': ['data'], 'properties': {'data': {'type': 'object', 'properties': {'secondStepRequired': {'type': 'boolean'}, 'role': {'type': 'string'}, 'passwordExpired': {'type': 'boolean'}}}}}))
b(O('STA', 2, 'POST', '/auth/second-step', 'staffSecondStep', 'Second step (authenticator code)', 'In plain words: the code from the authenticator app for Platform and Tenant Administrators (D-12, to confirm).', ['FR-014'], ['WF-25', 'WF-41'], 'Staff sign-in', public='part of sign-in; needs the proof from the first step.', req={'type': 'object', 'required': ['code'], 'properties': {'code': {'type': 'string', 'pattern': '^[0-9]{6}$'}}}))
b(O('STA', 3, 'POST', '/auth/token/refresh', 'staffRefreshToken', 'Renew the access token', 'In plain words: as for the customer API; a reused value ends the session family.', ['FR-014'], None, 'Staff sign-in', refresh=True, ok='204', okd='New cookies set.'))
b(O('STA', 4, 'POST', '/auth/sign-out', 'staffSignOut', 'Staff sign-out', 'In plain words: ends the session on the server.', ['FR-014'], None, 'Staff sign-in', ok='204', okd='Signed out.'))
b(O('STA', 5, 'POST', '/auth/password/forgot', 'forgotPassword', 'Ask for a password reset', 'In plain words: sends a single-use link valid for ' + BLUE('24 hours (suggested)') + '. The answer is the same whether or not the e-mail is known.', ['FR-014'], ['WF-25'], 'Staff sign-in', public='the user cannot sign in. Rate limited; neutral answer.', req={'type': 'object', 'required': ['email'], 'properties': {'email': {'type': 'string', 'format': 'email'}}}, ok='202', okd='If the address is known, a link was sent.', errs=['400', '422', '429']))
b(O('STA', 6, 'POST', '/auth/password/reset', 'resetPassword', 'Set a new password', 'In plain words: uses the single-use link and sets a password that follows the policy (12 characters or more, not on the common list).', ['FR-014'], ['WF-25'], 'Staff sign-in', public='the link is the proof.', req={'type': 'object', 'required': ['token', 'newPassword'], 'properties': {'token': {'type': 'string'}, 'newPassword': {'type': 'string', 'minLength': 12}}}, errs=['400', '404', '422', '429']))
b(O('STA', 7, 'POST', '/auth/invitations/accept', 'acceptInvitation', 'Accept an invitation', 'In plain words: a new staff user opens the invitation link and chooses a password; an expired link returns the invitation-expired error.', ['FR-014', 'FR-001'], ['WF-25'], 'Staff sign-in', public='the invitation link is the proof.', req={'type': 'object', 'required': ['token', 'password'], 'properties': {'token': {'type': 'string'}, 'password': {'type': 'string', 'minLength': 12}}}, errs=['400', '404', '422', '429']))
b(O('STA', 8, 'GET', '/auth/me', 'getMe', 'Who am I', 'In plain words: the signed-in staff user, role, tenant look and the menu items the role may see.', ['FR-014', 'FR-004'], None, 'Staff sign-in'))
b(O('SET', 1, 'GET', '/settings/branding', 'getBranding', 'Branding', 'In plain words: name, logo and colours of the tenant.', ['FR-004'], ['WF-33'], 'Settings'))
b(O('SET', 2, 'PUT', '/settings/branding', 'saveBranding', 'Save branding', 'In plain words: saves the name, logo, colours and certificate wording; a colour that fails the contrast rule is refused.', ['FR-004'], ['WF-33'], 'Settings', req={'type': 'object'}))
b(O('SET', 3, 'GET', '/settings/programme', 'getProgrammeSettings', 'Programme settings', 'In plain words: pass mark, whether questions can be skipped, stage order and the other programme rules.', ['FR-004', 'FR-022'], ['WF-34'], 'Settings'))
b(O('SET', 4, 'PUT', '/settings/programme', 'saveProgrammeSettings', 'Save programme settings', 'In plain words: saves the programme rules; a wrong value is named by field.', ['FR-004', 'FR-022'], ['WF-34'], 'Settings', req={'type': 'object'}))
b(O('SET', 5, 'GET', '/settings/assistant', 'getAssistantSettings', 'Assistant settings', 'In plain words: the assistant name, picture, labels, the on-off switch and the fallback setting.', ['FR-004', 'FR-005', 'FR-026'], ['WF-31'], 'Settings'))
b(O('SET', 6, 'PUT', '/settings/assistant', 'saveAssistantSettings', 'Save assistant settings', 'In plain words: saves the assistant settings.', ['FR-004', 'FR-005', 'FR-026'], ['WF-31'], 'Settings', req={'type': 'object'}))
b(O('SET', 7, 'GET', '/settings/messages', 'getMessageSettings', 'Messages and limits of the window', 'In plain words: the editable waiting and guardrail messages per language and the typed and spoken limits.', ['FR-004', 'FR-056'], ['WF-34'], 'Settings'))
b(O('SET', 8, 'PUT', '/settings/messages', 'saveMessageSettings', 'Save messages and limits', 'In plain words: saves the messages and limits; typed limit default 300 characters, spoken limit 30 seconds.', ['FR-004', 'FR-056'], ['WF-34'], 'Settings', req={'type': 'object'}))
b(O('SET', 9, 'POST', '/settings/limit-change-requests', 'requestLimitChange', 'Ask the platform for a higher limit', 'In plain words: sends a request to the platform administrator.', ['FR-006'], ['WF-38'], 'Settings', req={'type': 'object', 'required': ['limit', 'reason'], 'properties': {'limit': {'type': 'string'}, 'reason': {'type': 'string'}}}, ok='201', okd='Request sent.'))
cn = 'Content'
b(O('CNT', 1, 'GET', '/content/stages', 'listStages', 'Stages with their lessons', 'In plain words: the stages in order with lessons and status.', ['FR-045', 'FR-022'], ['WF-27'], cn))
b(O('CNT', 2, 'POST', '/content/stages', 'createStage', 'Add a stage', 'In plain words: adds a stage at the end.', ['FR-045', 'FR-022'], ['WF-27'], cn, req={'type': 'object', 'required': ['name'], 'properties': {'name': {'type': 'object', 'description': 'Name per language.'}}}, ok='201'))
b(O('CNT', 3, 'PATCH', '/content/stages/{stageId}', 'updateStage', 'Rename or move a stage', 'In plain words: changes the name or the order.', ['FR-045', 'FR-022'], ['WF-27'], cn, req={'type': 'object'}))
b(O('CNT', 4, 'DELETE', '/content/stages/{stageId}', 'deleteStage', 'Delete an empty stage', 'In plain words: refused while the stage still has lessons.', ['FR-045'], ['WF-27'], cn, ok='204'))
b(O('CNT', 5, 'GET', '/content/lessons', 'listLessons', 'Lessons', 'In plain words: lessons with search and stage and status filters.', ['FR-045'], ['WF-27'], cn, list=True, filters=['stage', 'status']))
b(O('CNT', 6, 'POST', '/content/lessons', 'createLesson', 'Add a lesson', 'In plain words: creates a draft lesson.', ['FR-045'], ['WF-28'], cn, req={'type': 'object'}, ok='201'))
b(O('CNT', 7, 'GET', '/content/lessons/{lessonId}', 'getLessonForEdit', 'Open a lesson to edit', 'In plain words: both languages, picture, status and versions.', ['FR-045'], ['WF-28'], cn))
b(O('CNT', 8, 'PATCH', '/content/lessons/{lessonId}', 'updateLesson', 'Save a lesson', 'In plain words: saves the text, picture and stage; a lesson cannot be published with the Hindi text missing.', ['FR-045'], ['WF-28'], cn, req={'type': 'object'}))
b(O('CNT', 9, 'DELETE', '/content/lessons/{lessonId}', 'deleteLesson', 'Delete a lesson', 'In plain words: removes a draft lesson; a published one is unpublished first.', ['FR-045'], ['WF-27'], cn, ok='204'))
b(O('CNT', 10, 'POST', '/content/lessons/{lessonId}/publish', 'publishLesson', 'Review and publish a lesson', 'In plain words: one person reviews and publishes (C-D2, to confirm); a new version replaces the old one for customers.', ['FR-048'], ['WF-28'], cn))
b(O('CNT', 11, 'POST', '/content/lessons/{lessonId}/unpublish', 'unpublishLesson', 'Unpublish a lesson', 'In plain words: hides the lesson from customers.', ['FR-048'], ['WF-27'], cn))
b(O('CNT', 12, 'GET', '/content/questions', 'listQuestions', 'Quiz question bank', 'In plain words: questions with search, status and topic filters and the counts.', ['FR-045', 'FR-027'], ['WF-29'], cn, list=True, filters=['status', 'topic', 'language']))
b(O('CNT', 13, 'POST', '/content/questions', 'createQuestion', 'Add a question', 'In plain words: creates a draft question with four options and one correct option, in both languages.', ['FR-045', 'FR-027'], ['WF-30'], cn, req={'type': 'object'}, ok='201'))
b(O('CNT', 14, 'GET', '/content/questions/{questionId}', 'getQuestion', 'Open a question', 'In plain words: the question with options and status.', ['FR-045'], ['WF-30'], cn))
b(O('CNT', 15, 'PATCH', '/content/questions/{questionId}', 'updateQuestion', 'Save a question', 'In plain words: refused when no correct option is chosen or two options are the same.', ['FR-045'], ['WF-30'], cn, req={'type': 'object'}))
b(O('CNT', 16, 'POST', '/content/questions/{questionId}/publish', 'publishQuestion', 'Publish a question', 'In plain words: only published questions are drawn for quizzes.', ['FR-048'], ['WF-30'], cn))
b(O('CNT', 17, 'POST', '/content/questions/{questionId}/archive', 'archiveQuestion', 'Archive a question', 'In plain words: takes the question out of the draw and keeps it.', ['FR-045'], ['WF-29'], cn))
b(O('CNT', 18, 'GET', '/content/answers', 'listApprovedAnswers', 'Approved answers', 'In plain words: the approved answers the assistant uses first.', ['FR-046'], ['WF-31', 'WF-32'], cn, list=True, filters=['status']))
b(O('CNT', 19, 'POST', '/content/answers', 'createApprovedAnswer', 'Add an approved answer', 'In plain words: adds an answer with its question wording in both languages.', ['FR-046'], ['WF-31', 'WF-32'], cn, req={'type': 'object'}, ok='201'))
b(O('CNT', 20, 'PATCH', '/content/answers/{answerId}', 'updateApprovedAnswer', 'Edit an approved answer', 'In plain words: edits the text; a Hindi text can be added later.', ['FR-046'], ['WF-32'], cn, req={'type': 'object'}))
b(O('CNT', 21, 'DELETE', '/content/answers/{answerId}', 'deleteApprovedAnswer', 'Remove an approved answer', 'In plain words: removes the answer from use.', ['FR-046'], ['WF-31'], cn, ok='204'))
b(O('CNT', 22, 'GET', '/content/unanswered', 'listUnanswered', 'Unanswered and model answers', 'In plain words: questions that had no approved answer and the ones the language model answered, with how often they were asked.', ['FR-026', 'FR-040'], ['WF-32'], cn, list=True, filters=['dealer', 'days', 'tab']))
b(O('CNT', 23, 'POST', '/content/unanswered/{itemId}/resolve', 'resolveUnanswered', 'Add an answer or mark not relevant', 'In plain words: turns the question into an approved answer, or marks it not relevant.', ['FR-026', 'FR-046'], ['WF-32'], cn, req={'type': 'object', 'required': ['action'], 'properties': {'action': {'type': 'string', 'enum': ['add-answer', 'not-relevant']}}}))
b(O('CNT', 24, 'POST', '/content/unanswered/{itemId}/flag', 'flagForSafetyReview', 'Flag for safety review', 'In plain words: marks a model answer for safety review; it stays in the list and no e-mail is sent (C-D7, to confirm).', ['FR-026'], ['WF-32'], cn))
b(O('CNT', 25, 'GET', '/content/videos', 'listAnswerVideos', 'Answer videos', 'In plain words: the recorded videos with language, length and status, and the order of the first suggested questions.', ['FR-055'], ['WF-48'], cn, list=True))
b(O('CNT', 26, 'POST', '/content/videos', 'registerAnswerVideo', 'Register an uploaded video', 'In plain words: links a finished upload to an approved answer; length ' + BLUE('36 to 60 seconds (C-D9, to confirm)') + '.', ['FR-055'], ['WF-48'], cn, req={'type': 'object'}, ok='201'))
b(O('CNT', 27, 'PATCH', '/content/videos/{videoId}', 'updateAnswerVideo', 'Edit a video record', 'In plain words: changes the linked answer, the language or the publish state.', ['FR-055'], ['WF-48'], cn, req={'type': 'object'}))
b(O('CNT', 28, 'DELETE', '/content/videos/{videoId}', 'deleteAnswerVideo', 'Remove a video', 'In plain words: removes the video; the answer falls back to text read aloud.', ['FR-055'], ['WF-48'], cn, ok='204'))
b(O('CNT', 29, 'PUT', '/content/videos/shown-first', 'setVideosShownFirst', 'Order of the first suggested questions', 'In plain words: sets up to 8 videos shown first.', ['FR-055', 'FR-054'], ['WF-48'], cn, req={'type': 'object'}))
b(O('CNT', 30, 'POST', '/content/imports', 'startImportCheck', 'Check a question-bank file', 'In plain words: starts the check of an uploaded spreadsheet and reports rows found, errors, warnings and pictures named. Nothing is loaded yet.', ['FR-045', 'FR-053'], ['WF-40'], cn, body_upload=True, asyn=True))
b(O('CNT', 31, 'GET', '/content/imports/{importId}', 'getImportReport', 'The import report', 'In plain words: the report of the check or of the load.', ['FR-045'], ['WF-40'], cn))
b(O('CNT', 32, 'POST', '/content/imports/{importId}/load', 'loadImport', 'Load the checked file', 'In plain words: loads the rows that passed; a duplicate can be skipped or loaded as chosen.', ['FR-045'], ['WF-40'], cn, asyn=True, req={'type': 'object', 'properties': {'duplicates': {'type': 'string', 'enum': ['skip', 'load-both']}}}))
b(O('CNT', 33, 'GET', '/content/import-template', 'getImportTemplate', 'Download the import template', 'In plain words: an address for the empty spreadsheet template.', ['FR-045'], ['WF-40'], cn))
nt = 'Network'
b(O('NET', 1, 'GET', '/dealers', 'listDealers', 'Dealers', 'In plain words: dealers with search, city, group and status filters.', ['FR-003'], ['WF-35'], nt, list=True, filters=['city', 'group', 'status']))
b(O('NET', 2, 'POST', '/dealers', 'createDealer', 'Add a dealer', 'In plain words: adds a dealer; the code format is checked.', ['FR-003'], ['WF-35'], nt, req={'type': 'object'}, ok='201'))
b(O('NET', 3, 'PATCH', '/dealers/{dealerId}', 'updateDealer', 'Edit a dealer', 'In plain words: edits the name, city and group.', ['FR-003'], ['WF-35'], nt, req={'type': 'object'}))
b(O('NET', 4, 'POST', '/dealers/{dealerId}/deactivate', 'deactivateDealer', 'Deactivate a dealer', 'In plain words: a customer who scans the dealer QR code then sees the dealer-inactive message.', ['FR-003'], ['WF-35'], nt))
b(O('NET', 5, 'POST', '/dealers/{dealerId}/activate', 'activateDealer', 'Activate a dealer', 'In plain words: switches the dealer back on.', ['FR-003'], ['WF-35'], nt))
b(O('NET', 6, 'GET', '/dealers/{dealerId}/qr-code', 'getDealerQrCode', 'QR code of a dealer', 'In plain words: an address of the printable QR code that carries the signed dealer token.', ['FR-003'], ['WF-35'], nt))
b(O('NET', 7, 'POST', '/dealers/imports', 'importDealers', 'Upload many dealers', 'In plain words: loads a spreadsheet of dealers in the background and returns the report.', ['FR-003'], ['WF-35'], nt, body_upload=True, asyn=True))
b(O('ACC', 1, 'GET', '/users', 'listUsers', 'Staff users', 'In plain words: the staff of the tenant with role and status.', ['FR-014'], ['WF-39'], 'Access', list=True, filters=['role', 'status']))
b(O('ACC', 2, 'POST', '/users/invitations', 'inviteUser', 'Invite a user', 'In plain words: sends an invitation by e-mail; a user can invite only within their own level.', ['FR-014'], ['WF-39'], 'Access', req={'type': 'object', 'required': ['email', 'role'], 'properties': {'email': {'type': 'string', 'format': 'email'}, 'role': {'type': 'string'}}}, ok='201'))
b(O('ACC', 3, 'POST', '/users/{userId}/invitation/resend', 'resendInvitation', 'Send the invitation again', 'In plain words: sends a fresh link when the first expired.', ['FR-014'], ['WF-39'], 'Access'))
b(O('ACC', 4, 'PATCH', '/users/{userId}/role', 'changeUserRole', 'Change a role', 'In plain words: the new rights apply at the next request and the change is audited.', ['FR-014'], ['WF-39'], 'Access', req={'type': 'object', 'required': ['role'], 'properties': {'role': {'type': 'string'}}}))
b(O('ACC', 5, 'POST', '/users/{userId}/deactivate', 'deactivateUser', 'Deactivate a user', 'In plain words: ends the sessions of the user; refused for the last administrator.', ['FR-014'], ['WF-39'], 'Access'))
b(O('ACC', 6, 'POST', '/users/{userId}/reactivate', 'reactivateUser', 'Reactivate a user', 'In plain words: switches the user back on.', ['FR-014'], ['WF-39'], 'Access'))
b(O('ACC', 7, 'GET', '/users/roles', 'listRoles', 'Roles and what they can do', 'In plain words: the roles of this tenant with a plain description.', ['FR-014'], ['WF-39'], 'Access'))
rs = 'Results'
b(O('RES', 1, 'GET', '/reports/dashboard', 'getDashboard', 'Programme dashboard', 'In plain words: registered, learning now, completed, certificates and pass rate, and progress by dealer, for a chosen period.', ['FR-042', 'FR-043'], ['WF-26'], rs, query=[('period', 'programme, month or week')]))
b(O('RES', 2, 'GET', '/reports/customers', 'listCustomersReport', 'Customers and progress', 'In plain words: customers with stage, progress and dealer; the mobile number is masked (T-D10).', ['FR-043', 'FR-044'], ['WF-36'], rs, list=True, filters=['dealer', 'stage']))
b(O('RES', 3, 'GET', '/reports/customers/{customerId}', 'getCustomerRecord', 'A customer record', 'In plain words: the progress and answers of one customer, including skipped questions.', ['FR-044'], ['WF-36'], rs))
b(O('RES', 4, 'GET', '/reports/certificates', 'listCertificates', 'Certificates register', 'In plain words: certificates with serial, holder, dealer, date and status.', ['FR-043'], ['WF-37'], rs, list=True, filters=['status', 'dealer']))
b(O('RES', 5, 'POST', '/reports/certificates/{certificateId}/revoke', 'revokeCertificate', 'Revoke a certificate', 'In plain words: the tenant administrator revokes with a written reason; the public check then shows it as revoked (T-D11, to confirm).', ['FR-030'], ['WF-37'], rs, req={'type': 'object', 'required': ['reason'], 'properties': {'reason': {'type': 'string', 'minLength': 5}}}))
b(O('RES', 6, 'GET', '/reports/usage', 'getUsage', 'Usage and limits', 'In plain words: assistant questions, language-model calls and speech minutes against the tenant limits.', ['FR-006'], ['WF-38'], rs, query=[('period', 'month')]))
b(O('RES', 7, 'POST', '/reports/exports', 'startExport', 'Start an export', 'In plain words: starts a background export (customers or certificates); the file has no mobile number.', ['FR-043'], ['WF-36', 'WF-37'], rs, req={'type': 'object', 'required': ['report'], 'properties': {'report': {'type': 'string', 'enum': ['customers', 'certificates']}}}, asyn=True))
b(O('RES', 8, 'GET', '/reports/exports/{exportId}', 'getExport', 'Export status and address', 'In plain words: the status and, when ready, a signed address of the file.', ['FR-043'], ['WF-36', 'WF-37'], rs))
fl = 'Files'
b(O('FIL', 1, 'POST', '/files/uploads', 'createUpload', 'Start an upload', 'In plain words: returns a signed upload address after checking type and size.', ['FR-045', 'FR-055'], ['WF-28', 'WF-30', 'WF-48'], fl, req={'type': 'object', 'required': ['purpose', 'fileName', 'size'], 'properties': {'purpose': {'type': 'string'}, 'fileName': {'type': 'string'}, 'size': {'type': 'integer'}}}, ok='201', big=True))
b(O('FIL', 2, 'POST', '/files/uploads/{uploadId}/complete', 'completeUpload', 'Finish an upload', 'In plain words: tells the server the file arrived; it is checked by content and its checksum is stored.', ['FR-045', 'FR-055'], ['WF-28', 'WF-30', 'WF-48'], fl))
b(O('FIL', 3, 'GET', '/files/{fileId}/address', 'getFileAddress', 'Signed address of a file', 'In plain words: a time-limited address after a permission check.', ['FR-045'], ['WF-28', 'WF-48'], fl))
pl = 'Platform'
b(O('PLT', 1, 'GET', '/platform/tenants', 'listTenants', 'Tenants', 'In plain words: all tenants with state, dealers and customers. Platform Administrator only.', ['FR-001', 'FR-002'], ['WF-42'], pl, list=True, filters=['state']))
b(O('PLT', 2, 'POST', '/platform/tenants', 'createTenant', 'Create a tenant', 'In plain words: creates the tenant, its first administrator invitation and the default programme.', ['FR-001'], ['WF-43'], pl, req={'type': 'object'}, ok='201'))
b(O('PLT', 3, 'GET', '/platform/tenants/{tenantId}', 'getTenant', 'Tenant details and history', 'In plain words: details, models, limits and the lifecycle history.', ['FR-001', 'FR-002'], ['WF-44'], pl))
b(O('PLT', 4, 'POST', '/platform/tenants/{tenantId}/suspend', 'suspendTenant', 'Suspend a tenant', 'In plain words: nothing is deleted; the tenant gets a clear message at sign-in.', ['FR-002'], ['WF-42', 'WF-44'], pl, req={'type': 'object', 'required': ['reason'], 'properties': {'reason': {'type': 'string'}}}))
b(O('PLT', 5, 'POST', '/platform/tenants/{tenantId}/reactivate', 'reactivateTenant', 'Reactivate a tenant', 'In plain words: switches the tenant back on.', ['FR-002'], ['WF-42', 'WF-44'], pl))
b(O('PLT', 6, 'POST', '/platform/tenants/{tenantId}/offboard', 'offboardTenant', 'Offboard a tenant', 'In plain words: ends the tenant; asks for a reason and the tenant code. Retention of the records is open (Q-020).', ['FR-002'], ['WF-44'], pl, req={'type': 'object', 'required': ['reason', 'tenantCode'], 'properties': {'reason': {'type': 'string'}, 'tenantCode': {'type': 'string'}}}))
b(O('PLT', 7, 'GET', '/platform/models', 'getModelCatalogue', 'Models and avatar defaults', 'In plain words: the engines, speech services and avatars on offer and the platform default.', ['FR-005'], ['WF-45'], pl))
b(O('PLT', 8, 'PUT', '/platform/models/default', 'saveDefaultModels', 'Save the platform default', 'In plain words: saves the default set and the voice length (30 to 1800 seconds).', ['FR-005'], ['WF-45'], pl, req={'type': 'object'}))
b(O('PLT', 9, 'PUT', '/platform/tenants/{tenantId}/models', 'saveTenantModels', 'Map models to a tenant', 'In plain words: sets the tenant to the default or its own set.', ['FR-005'], ['WF-45'], pl, req={'type': 'object'}))
b(O('PLT', 10, 'GET', '/platform/limits', 'listLimitsAndUsage', 'Limits and usage of all tenants', 'In plain words: usage against limits for every tenant, with the over-100-percent cases.', ['FR-006'], ['WF-46'], pl, list=True))
b(O('PLT', 11, 'PUT', '/platform/tenants/{tenantId}/limits', 'saveTenantLimits', 'Set the limits of a tenant', 'In plain words: sets or clears the limits.', ['FR-006'], ['WF-46'], pl, req={'type': 'object'}))
AT = [{'name': n, 'description': d} for n, d in [('Staff sign-in', 'Sign-in, second step, reset and invitation (the HLD does not list these routes; added here)'), ('Settings', 'Branding, programme, assistant, messages'), ('Content', 'Stages, lessons, questions, answers, videos, import'), ('Network', 'Dealers and QR codes'), ('Access', 'Staff users and roles'), ('Results', 'Dashboard, customers, certificates, usage, exports'), ('Files', 'Uploads and signed delivery'), ('Platform', 'Tenants, models, limits (Platform Administrator)')]]

def write(name, doc):
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f: json.dump(doc, f, indent=1, ensure_ascii=False)
    print(name, sum(len(v) for v in doc['paths'].values()), 'operations')

write('customer.v1.json', build({'title': 'Suraksha Mitra Customer API', 'version': '1.0.0', 'description': 'The API behind the customer screens (phone and kiosk). Contract-first: operations marked draft are completed with the stories that use them. Examples are made up. Numbers in blue are suggestions to confirm.'}, '/api/customer/v1', C, 'Customer audience: a customer token never opens the admin API.', CT, S))
write('public.v1.json', build({'title': 'Suraksha Mitra Public API', 'version': '1.0.0', 'description': 'Calls that need no sign-in: the certificate check page and the health checks. The versioned API for outside systems (API keys, events) is added in the later phase.'}, '/api/public/v1', PUBO, 'No sign-in.', PT, {'PublicCertificate': S['PublicCertificate']}))
write('admin.v1.json', build({'title': 'Suraksha Mitra Admin API', 'version': '1.0.0', 'description': 'The API behind the staff consoles: platform administrator, tenant administrator and content owner. Role, tenant and dealer are checked on every call.'}, '/api/admin/v1', A, 'Staff audience: a staff token never opens the customer API.', AT, {'SignInRequest': S['SignInRequest']}))
