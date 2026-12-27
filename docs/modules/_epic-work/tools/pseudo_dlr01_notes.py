# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-DLR-01 whose methods the LLD steps tables do not describe.
Run:  python pseudo_dlr01_notes.py   -> writes pseudo_dlr01_notes.json (read by build_pseudo.py --notes).
Later-phase epic: decisions D-19..D-23 are not settled, so every guessed value is marked (suggested) and is listed in
docs/modules/_epic-work/PSEUDO-SUBTASK-NOTES-LATE.md."""
from late_notes_lib import make, write

N, cls = make()

# NOTES-START
# ------------------------------------------------------------------ slice 1: dashboard
cls("DealerDashboardController", "Thin door for the dealer dashboard read.",
    get=["Route needs dealer.console.read (RequirePermission); RouteGuard refuses any caller who is not a Dealer Administrator and writes the refusal to the security log.",
         "Validate the query with DashboardQueryDto; a dealer id in the query, body or header is not a field and is refused or ignored (DealerScope).",
         "Call DealerDashboardQuery.read; return the figures and the period used through DealerDashboardTransformer."])
cls("ReportPeriodPolicy", "Keeps the rules of the report period in one place.",
    parse=["Accept period this_month, last_month or custom; for the first two work the first and last day from the shared day helper in the tenant's time zone.",
           "For custom require from and to as dates, from not after to, and at most 366 days between them; both days are included (the last day counts to 23:59:59).",
           "Return the first and last day; any other value is refused 422 naming the field (period, from or to) and nothing is counted."])
cls("FunnelPolicy", "Keeps the rules of the funnel: four steps and a step is never larger than the one before.",
    steps=["Return the four steps in order: Signed in, Awareness, Education, Assessment.",
           "Attach the count of customers who reached each step; a step with no customers is 0, not missing."],
    assertNotLarger=["Walk the steps in order and compare each with the one before it.",
                     "When a step is larger than the previous one, throw a defect error and write a security-log entry: the counting is wrong and the dashboard must not show it."])
cls("DealerDashboardSpec", "Test of the dashboard: only a name beyond counts, a wrong period is refused, the funnel never grows.",
    assertNoPersonalDataBeyondName=["Seed customers with name, phone and e-mail; read the dashboard.", "Expect the recent-activity list to hold the name only; no phone, e-mail, customer id or dealer of entry."],
    assertPeriodRefused=["Call with from after to, with a span of 367 days and with a value that is not a date.", "Expect 422 naming the field each time and no count made (the reader stand-in records no call)."],
    assertFunnelNeverGrows=["Seed 120 signed in, 70 Awareness, 40 Education, 25 Assessment (the sample of the story).", "Expect each step at most the one before; feed a wrong seed and expect FunnelPolicy to refuse."])
# ------------------------------------------------------------------ slice 2: coupon report
cls("CouponReportQueryDto", "Checks the filter, sort and page values of the dealer coupon list.",
    rules=["state: issued, valid, redeemed or expired; dates from and to: dates, from not after to; sort: names from DealerCouponLists only.",
           "page and pageSize: whole numbers, pageSize at most DealerConsoleLimits.maxPageSize (larger is refused, not cut).",
           "No dealer id field: the dealer comes from the session. Unknown fields are refused by StrictValidationPipe."])
cls("DealerCouponReportTransformer", "Builds the coupon report answer.",
    toBody=["Return the rows (coupon name, customer first name, value, state; for a redeemed row the redemption date and the staff member's name) and the totals per state (count and value).",
            "A tenant coupon redeemed at another dealer is shown as 'Redeemed elsewhere' without that dealer's name; the coupon code and the phone number are never returned."])
cls("DealerCouponReport", totals=[
    "Group the rows of the dealer by state through CouponStateTotals.group; add count and value per state.",
    "Work Issued as the total of Valid, Redeemed and Expired through CouponStateTotals.issuedTotal (Issued is not a state of its own).",
    "Check that the totals add up to the rows listed; if not, fail rather than show wrong totals."])
cls("CouponStateTotals", "Keeps the grouping of coupons by state in one small place.",
    group=["Put each row in exactly one state: Redeemed when it has a redemption at this dealer, Expired when not redeemed and the expiry date has passed, else Valid.",
           "Add count and value per state and return the three groups."],
    issuedTotal=["Return the sum of the three states (count and value); this is the 'Issued' figure shown."])
cls("DealerCouponLists", "The sort and filter names the dealer coupon list accepts.",
    todo=["Sort names: issuedAt, expiresAt, state, value; filter names: state, from, to (suggested list).", "Export them as the arrays SortFilterWhitelist checks against."])
cls("DealerCouponReportSpec", "Test of the coupon report: own dealer only, totals add up, page limit, staff refused.",
    assertOwnDealerOnly=["Seed coupons of dealer D1 and D2 and a tenant coupon redeemed at D2; read the list as the Administrator of D1.", "Expect only D1's customers and D1's redemptions; the D2 redemption shows as 'Redeemed elsewhere' with no dealer name."],
    assertTotalsAddUp=["Read the list with every state present.", "Expect the sum of the states equal to the rows listed and Issued equal to Valid plus Redeemed plus Expired."],
    assertPageLimit=["Ask for a page size above the limit.", "Expect 422 (or the limit applied, as the limiter is set) and no more rows than the limit."],
    assertStaffRefused=["Call the list as Dealer Staff, Content Owner and with no session.", "Expect a refusal on each and one security-log entry."])
cls("DealerCouponSourcePort", "A named door to the coupon records of the rewards epic.",
    listForDealer=["Input: tenant, dealer, filter and page. Answer: rows of coupon name, customer first name, value, state, expiry and owner; implemented on CouponRepository.listForDealer of EPIC-RWD-01.",
                   "Reads only; this epic writes nothing to the rewards records."],
    redemptionOf=["Input: coupon ids. Answer: for each redeemed coupon the redemption time, the dealer and the staff member; nothing for the others."])
cls("StaffNameReaderPort", "A named door to the names of dealer staff.",
    namesOf=["Input: staff ids of one dealer. Answer: first and last name for each; an unknown id returns nothing.", "Used only for the redeemed rows; no phone or e-mail is part of the answer."])
# ------------------------------------------------------------------ slice 3: export
cls("DealerCouponExportController", "Thin door for the coupon export (start, status).",
    start=["Route needs dealer.console.export (RequirePermission); only a Dealer Administrator passes.",
           "Validate the body with StartExportDto and take the Idempotency-Key; a repeat returns the first export id.",
           "Call DealerExportService.start; answer 202 with the export id through DealerExportTransformer."],
    status=["Take the export id from the path (UUID) and call DealerExportService.status with the dealer and requester of the session.",
            "An export of another dealer or another user, not ready or expired answers 404 with no address (ExportNotFoundException).",
            "Return the state and, when ready, the short-lived address through the transformer."])
cls("StartExportDto", "Checks the filter of an export request.",
    rules=["Same fields and rules as CouponReportQueryDto for state, from and to; no page fields (the export takes every row of the filter).",
           "Unknown fields and any dealer id are refused."])
cls("DealerExportTransformer", "Builds the answers of the export calls.",
    toBody=["Start: exportId and state running. Status: state (running, ready, failed), row count when ready, and the address and its expiry time when ready.",
            "Never return the storage path, the checksum or another user's export."])
cls("CsvCellEncoder", safe=[
    "Take the cell text; when it starts with =, +, - or @ (also after a tab or a line break) put a single quote in front so that a spreadsheet reads it as text.",
    "Wrap the cell in quotes when it holds a comma, a quote or a line break and double any quote inside; return the text."])
cls("ExportLimitsPolicy", "Keeps the size limit of an export.",
    assertWithinRows=["Count the rows of the filter with one count query (no rows are read).",
                      "When the count is above DealerExportSettings.maxRows throw ExportTooLargeException (409, message to narrow the filter)."])
cls("DealerExportSettings", "The numbers and the format of the dealer export.",
    maxRows=["Return 50000 rows (from the story; open point P-8, not settled)."],
    addressLifeSeconds=["Return 300 seconds as the life of the file address (suggested)."],
    format=["Return csv with a header row, a comma as separator and UTF-8 with a byte order mark (suggested)."])
cls("DealerExportSpec", "Test of the export: formula cells as text, address only for the requester, address expires, too large refused.",
    assertFormulaCellsAsText=["Seed a coupon whose customer name starts with =HYPERLINK; run the export; read the file.", "Expect the cell written as text with the leading quote."],
    assertAddressOnlyForRequester=["Ask for the status as another user of the same dealer and as an Administrator of another dealer.", "Expect 404 and no address for both."],
    assertAddressExpires=["Get an address; move the clock past addressLifeSeconds; use it.", "Expect refusal; the status call gives a new address only while the file exists."],
    assertTooLarge=["Seed 50001 rows for the filter and start an export.", "Expect 409 EXPORT_TOO_LARGE and no job started."])
# ------------------------------------------------------------------ slice 4: unanswered
cls("DealerUnansweredController", "Thin door for the dealer's list of unanswered questions.",
    list=["Route needs dealer.console.questions (RequirePermission); Dealer Administrator and Dealer Staff pass, any other caller is refused and logged.",
          "Validate the query with UnansweredQueryDto; call DealerUnansweredQuery.list with the dealer from the session.",
          "Return the page through UnansweredQuestionTransformer."])
cls("UnansweredQueryDto", "Checks the period, handled filter and page of the question list.",
    rules=["period: this_month, last_month or custom with from and to as for the dashboard; handled: yes, no or all; sort: timesAsked or lastAsked.",
           "page and pageSize: whole numbers, pageSize within the limit; no dealer id field."])
cls("DealerUnansweredSpec", "Test of the question list: no personal detail, markup stays text, own dealer only.",
    assertNoPersonalDetail=["Seed a question with a phone number, an e-mail address and a 12-digit number; read the list.", "Expect all three masked and no customer name or id in the row."],
    assertMarkupStaysText=["Seed a question with <script>alert(1)</script>; read the list.", "Expect the text returned as plain text (escaped) with the content type of data, never as markup."],
    assertOwnDealerOnly=["Seed the same question at dealer D1 and D2; read as D1.", "Expect times asked of D1 only and none of D2 added."])
# ------------------------------------------------------------------ slice 5: marks
cls("DealerQuestionMarkController", "Thin door for the marks on a question (handled, cleared, passed on).",
    markHandled=["Route needs dealer.console.questions; take the question id from the path and the Idempotency-Key from the header.",
                 "Call DealerQuestionMarkService.markHandled; a repeat answers the same without a second change."],
    clearHandled=["Same guard and key; call DealerQuestionMarkService.clearHandled; clearing a question not marked answers the same, no error."],
    passOn=["Same guard and key; call DealerQuestionMarkService.passOn.", "Answer with the state 'passed on' and, where the content owner has resolved it, the outcome."])
cls("QuestionMarkDto", "Checks the question id and the key of a mark call.",
    rules=["questionId: UUID from the path; an id of another dealer is not a validation error, the service answers 404.", "Idempotency-Key: 16 to 64 characters, required (missing is 400). No body field is accepted."])
cls("QuestionMarkRepository", "The only place that reads or writes the marks of questions (table dealer_question_mark).",
    marksOf=["Read the marks (handled, passed_on) of the dealer for a list of question keys in one query; tenant and dealer filters stay on."],
    set=["Insert the mark of the kind for the dealer and question; the unique key (tenant, dealer, question, kind) makes a repeat change nothing; say whether a row was added."],
    clear=["Delete the handled mark of the dealer and question in one statement; say how many rows were removed (0 is a normal answer)."],
    findPassOn=["Read the pass-on mark of the dealer and question; return nothing when absent."])
cls("QuestionMarkRepeatSpec", "Test that a repeated mark or pass-on has no second effect and another dealer's question is not found.",
    assertRepeatNoSecondEffect=["Mark handled twice, clear twice, pass on twice in one period.", "Expect one mark row and one item for the content owner; no error on the repeat."],
    assertOtherDealerNotFound=["Call each mark route with a question id of dealer D2 as the staff of D1.", "Expect 404 and no row written."])
cls("ReviewItemPort", "A named door to the unanswered-question review of the content epic.",
    addDealerReference=["Input: tenant, question key, period and dealer id. Answer: the item id.", "Finds the one item for the question and period or creates it, and adds the dealer reference only: no staff name, no customer data, no phone number."])
# ------------------------------------------------------------------ slice 6: score job
cls("DealerScoreService", runForTenant=[
    "Read the latest formula of the tenant with ScoreFormulaRepository.latest; none: throw FormulaNotSetException and score nothing (dealers see 'not set').",
    "Find the last closed month that has no complete run; the job never scores a month that is not closed.",
    "Call runForMonth for that month; return how many dealers were scored and how many had no data."])
cls("ScoreCalculator", "Keeps the arithmetic of the score in one small class.",
    compute=["Take the three measures of the dealer (used, finished, assessed) as shares of the customers of the dealer in the month, each from 0 to 1.",
             "Multiply each by its weight of the formula (weights add to 100) and add them; round to a whole number from 0 to 100.",
             "A dealer with no customers in the month gets no number: return the state no_data."],
    average=["Add the scores of the dealers that have a number and divide by their count; dealers with no data are left out.",
             "With no scored dealer return no average (not 0)."])
cls("DealerScoreRerunSpec", "Test of the score run: rollback on failure, no dealer scored twice, no-data dealer.",
    assertRollbackOnFailure=["Make the third dealer's measures fail; run the month.", "Expect ScoreRunFailedException and no row in dealer_score for the month (the unit of work is rolled back)."],
    assertNoDealerScoredTwice=["Run the month twice with the same formula.", "Expect one row per dealer and month; with a new formula version expect the rows replaced, still one per dealer."],
    assertNoDataDealer=["Seed a dealer with no customers in the month.", "Expect state no_data, no score and the dealer left out of the average."])
cls("DealerMeasuresReaderPort", "A named door to the monthly counts of a dealer.",
    measuresForMonth=["Input: tenant and month. Answer: for each active dealer the customers who used the programme, who finished it and who were assessed; implemented by the reporting library of the tenant reports.",
                      "A dealer with no customers is returned with zeros, not left out."])
cls("ActiveTenantListPort", "A named door to the list of active tenants.",
    list=["Answer: the ids of tenants whose state is active; a suspended or offboarded tenant is not in the list (implemented by the platform tenant library)."])
# ------------------------------------------------------------------ slice 7: formula and scores
cls("ScoreFormulaController", "Thin door for the score formula routes (get, save).",
    get=["Route needs dealer.console.formula (RequirePermission); only the Tenant Administrator passes.", "Call ScoreFormulaSetting.read; return the latest version, or 'not set', through ScoreFormulaTransformer."],
    save=["Same permission; validate the body with SaveScoreFormulaDto; take the Idempotency-Key.", "Call ScoreFormulaSetting.save; answer with the new version through the transformer."])
cls("DealerScoresController", "Thin door for the list of every dealer's score of a month.",
    list=["Route needs dealer.console.scores.all (RequirePermission); only the Tenant Administrator passes; a Dealer Administrator, Dealer Staff or Content Owner is refused and logged.",
          "Validate the query with ScoresQueryDto; call ScoreFormulaSetting.scoresOfMonth; return the scores and the tenant average."])
cls("SaveScoreFormulaDto", "Checks the measures and weights of a formula.",
    rules=["measures: a list of keys from the allowed three: used, finished, assessed; each at most once.", "weights: one whole number from 0 to 100 for each measure; the sum is checked by ScoreFormulaPolicy.", "Unknown fields are refused."])
cls("ScoresQueryDto", "Checks the month and page of the scores list.",
    rules=["month: YYYY-MM, not in the future; default is the last closed month.", "page and pageSize: whole numbers within the limit."])
cls("ScoreFormulaTransformer", "Builds the formula answer.",
    toBody=["Return version, measures with weights, createdBy (name) and createdAt; when no formula exists return status not set.", "No internal ids other than the version."])
cls("ScoreFormulaSetting", read=["Read the latest formula of the tenant from ScoreFormulaRepository.latest.", "Return it with its version, or the status not set when there is none; the platform never supplies a formula."])
cls("ScoreFormulaPolicy", "Keeps the rules of a valid formula in one place.",
    assertValid=["Check that every measure key is one of used, finished, assessed and appears once.", "Check that the weights are whole numbers from 0 to 100 and add up to exactly 100.", "Otherwise throw WeightsInvalidException naming the field (422)."])
cls("ScoreFormulaSpec", "Test of the formula: weights must add to 100, dealer roles refused, new version used by the next run.",
    assertWeightsMustAddTo100=["Save weights 50, 30, 30 and 50, 30, 10.", "Expect 422 for both with the field named and no new version stored."],
    assertDealerRolesRefused=["Call get, save and the scores route as Dealer Administrator, Dealer Staff and Content Owner.", "Expect a refusal each time and a security-log entry."],
    assertNewVersionUsedNextRun=["Save a new formula; run the score job for the month.", "Expect the scores to carry the new formula_version."])
# ------------------------------------------------------------------ slice 8: performance
cls("DealerPerformanceController", "Thin door for the dealer's own performance report.",
    get=["Route needs dealer.console.performance (RequirePermission); only a Dealer Administrator passes.", "Validate the query with PerformanceQueryDto; call DealerPerformanceReport.read with the dealer from the session.", "Return the report through DealerPerformanceTransformer."])
cls("PerformanceQueryDto", "Checks the month of the performance report.",
    rules=["month: YYYY-MM, not in the future; when missing the last closed month is used.", "No dealer id field."])
cls("DealerPerformanceTransformer", "Builds the performance answer.",
    toBody=["Return month, status, score (only when available), the three measures, the trend of earlier months and the tenant average of the same month.",
            "The average is one number; no other dealer's name, id or score is in the answer."])
cls("ScoreStatusPolicy", "Keeps the rule of what the report says about a month.",
    statusOf=["No formula set for the tenant: return not set.", "Month not closed yet: return in progress (no number, not ranked).", "Month closed with a state no_data or no stored score: return not available.", "Otherwise return available."])
cls("DealerPerformanceSpec", "Test of the performance report: own dealer only, average without names, status when the month is not closed.",
    assertOwnDealerOnly=["Seed scores for D1 and D2; read as D1 with D2's id in the query.", "Expect D1's score only."],
    assertAverageHasNoNames=["Read the report.", "Expect the average as one number and no dealer name or score of another dealer anywhere in the answer."],
    assertStatusWhenNotClosed=["Read the current month and a month with no formula.", "Expect in progress and not set, with no number in either."])
# ------------------------------------------------------------------ slice 9: scope
cls("DealerConsolePermissions", "The permission names of the dealer console.",
    todo=["Declare dealer.console.read, dealer.console.export, dealer.console.questions, dealer.console.formula, dealer.console.scores.all and dealer.console.performance.",
          "PermissionResolver resolves them for the role in the session; no role name is written in a route."])
cls("DealerScopeProbe", "Probe that tries to read and write across a dealer or tenant border.",
    crossDealerRead=["For each route that reads, call it as an Administrator of D1 with the id of a row of D2.", "Expect 404 or a refusal and no data of D2."],
    crossDealerWrite=["For each route that writes (marks, export start), call it as D1 with an id of D2.", "Expect 404 and no row changed."],
    crossTenantRead=["Repeat the reads with an id of another tenant.", "Expect 404 and no data."])
cls("DealerScopeSpec", "Test that the dealer scope comes from the session and fails closed.",
    assertSessionOnly=["Send a different dealer id in the body, the query and a header.", "Expect the answer to be for the session's dealer or a refusal, never for the sent id."],
    assertErrorRefuses=["Make the permission lookup throw.", "Expect a refusal (ScopeLookupFailedException handled as 403), not data."],
    assertSuspendedTenantRefused=["Suspend the tenant; call a console route.", "Expect the standard refusal and the session ended."],
    assertRoleChangeNextRequest=["Move a staff member to another dealer, or deactivate them, between two requests.", "Expect the second request to use the new rights."])
# ------------------------------------------------------------------ slice 10: audit and limits
cls("DealerConsoleAuditEvents", "The event names this epic writes to the audit log.",
    todo=["Declare: dashboard read, coupon list read, export started, export downloaded, unanswered list read, question handled, handled cleared, question passed on, formula saved, score read.",
          "AuditWriter accepts only a name from this list."])
cls("DealerConsoleLimits", "The size limits of the dealer console.",
    maxPageSize=["Return 50 rows (suggested)."],
    exportsPerHour=["Return 5 exports per dealer per hour (suggested)."])
cls("DealerConsoleAuditSpec", "Test that every event is written and that the page and export limits apply.",
    assertEveryEventWritten=["For each name in DealerConsoleAuditEvents run the action; expect exactly one audit entry with who, tenant, dealer, action, object and time."],
    assertPageLimit=["Ask for a page above the limit.", "Expect the refusal and an audit-free read (nothing returned)."],
    assertExportRateLimit=["Start six exports in an hour as one dealer.", "Expect the sixth refused with 429 and a clear message, and no job started."])
# ------------------------------------------------------------------ slice 11: isolation pack
cls("DealerConsoleRestrictedActions", "The list of routes of this epic with the roles allowed and refused.",
    list=["Return one row for each route of stories 1 to 10: route, allowed roles, refused roles.", "A new route is added here in the same change; the matrix test reads this list."])
cls("DealerIsolationSpec", crossDealer=["Call every route of stories 1 to 10 as the Administrator of D1 with an id of D2.", "Expect a refusal or 404 and no data of D2."],
    crossTenant=["Call every route with an id of another tenant.", "Expect a refusal or 404 and no data."])
cls("TenantTotalsReaderPort", "A named door to the tenant totals of the tenant reports epic.",
    totalsForPeriod=["Input: tenant and period. Answer: the tenant's signed in, Awareness, Education and Assessment counts, worked by the same rules as the tenant reports (EPIC-TEN-03)."])
cls("DealerParticipationReaderPort", "A named door to the participation counts of a dealer. The reporting library of the tenant reports gives the real class later.",
    counts=["Input: tenant, dealer and the first and last day. Answer: sign-ins, modules started and modules completed for customers whose dealer of first entry is this dealer (P-2)."],
    funnel=["Input: tenant, dealer and period. Answer: the number of customers that reached Signed in, Awareness, Education and Assessment, counted by the same rules as the tenant reports."],
    latestCustomerNames=["Input: tenant, dealer, period and a count. Answer: the latest customers by first name and last name only, newest first, at most the count (suggested 10); no phone number, e-mail or id."])
cls("UnansweredQuestionReaderPort", "A named door to the unanswered-question records the content epic writes when the chat reports a fallback.",
    forDealer=["Input: tenant, dealer, period, handled filter and page. Answer: rows of question key, text already masked, times asked and last asked date, for this dealer only.", "The chat code base is not touched: only the records are read."])
# NOTES-END

write(N, __file__, "pseudo_dlr01_notes.json")
