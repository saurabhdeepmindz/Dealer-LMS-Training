# batch k: the Ask button on the customer screens (26 Dec 2026)
for _i in ['WF-05', 'WF-06', 'WF-07', 'WF-08', 'WF-11', 'WF-12', 'WF-13', 'WF-14', 'WF-15', 'WF-16', 'WF-17', 'WF-18', 'WF-19', 'WF-20', 'WF-21']:
    try:
        _sp = W(_i)['spec']
    except Exception:
        continue
    if _sp.get('flows') is not None and not any(f.get('to') == 'WF-10' for f in _sp['flows']):
        _sp['flows'].append({'action': 'Ask button (assistant)', 'to': 'WF-10', 'note': 'Stays in view on this screen; Close returns here'})
item('WF-10', 9).update(description='Sound on or off. New chat clears the transcript and returns the avatar, welcome message and suggested questions to the first view. Close stops any video and microphone and returns the customer to the screen the window was opened from. The window is opened by the "Ask" button that stays in view on the customer screens after sign-in (not on consent, code and error screens).')
