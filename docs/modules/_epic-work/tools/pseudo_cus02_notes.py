# -*- coding: utf-8 -*-
"""Text notes for classes of EPIC-CUS-02 that the LLD steps tables do not describe. Run: python pseudo_cus02_notes.py"""
import json
from pathlib import Path

N = {}


def cls(name, plain=None, todo=None, **methods):
    d = {}
    if plain:
        d["plain"] = plain
    if todo:
        d["todo"] = todo
    if methods:
        d["methods"] = {m: {"plain": v[0], "todo": v[1]} for m, v in methods.items()}
    N[name] = d



# ---- EPIC-CUS-02 back end
cls("IdleSessionPolicy", None, None, assertActive=("refuses a session that is past its idle limit", [
    "Take the session and its last-activity time; limit = limitFor(tenant, device kind).",
    "If now minus last activity is more than the limit, throw SessionExpiredException (401); otherwise return without a change.",
    "The check runs on every request, so the limit does not depend on the browser timer."]))
cls("LaterWinsPolicy", None, None, resolve=("keeps the later saved of two saves of one lesson", [
    "Compare the saved-at time of the stored row with the incoming save of the same lesson.",
    "The later one is kept; a lesson already done never goes back to started (suggested, open point P-7 of the stories).",
    "Return the row to keep; the caller writes it inside its transaction."]))
cls("RetentionPolicy", None, None, cutoffFor=("gives the date before which progress rows may be removed", [
    "Read the retention months of the tenant (SessionSettingsProvider, suggested default from the tenant settings).",
    "Return now minus the retention period; rows older than it are removed by the retention job.",
    "No person data is read here; only the tenant setting."]))
cls("SessionEndJourney", None, None, walkThrough=("walks the session-end journey from the menu to Session ended", [
    "Sign in a test customer, open the menu, choose Exit session and confirm.",
    "Assert the progress is saved, the session is ended and revoked, and Session ended is shown.",
    "Press Back: assert no earlier screen or detail is shown (WF-20, WF-21, WF-22)."]))
cls("TenancyProbe", None, None,
    crossTenantRead=("proves a customer of one tenant cannot read progress of another", [
        "Create progress rows in tenant A and sign in as a customer of tenant B.",
        "Call API-PRG-02 with ids of tenant A; assert 404 or an empty answer and no data of A."]),
    crossTenantWrite=("proves a customer of one tenant cannot save progress into another", [
        "Sign in as a customer of tenant B and call API-PRG-04 with a lesson id of tenant A.",
        "Assert the refusal (404/403) and that no row is written in either tenant."]))
# ---- EPIC-CUS-02 front end
cls("EndedRoute", None, None, render=("shows the Session ended page", [
    "Thin route (F1): render SessionEndedPage; no personal detail is read."]))
cls("CustomerLayout", None, None, render=("wraps every signed-in route in the customer shell with the idle notice", [
    "Render CustomerShell around the children; host IdleNotice driven by useIdleTimer.",
    "A server refusal (401) goes to Session ended through SessionExpiredHandler."]))
cls("MenuRoute", None, None, render=("shows the menu page", ["Thin route (F1): render MenuPage; session and language come from useSession."]))
cls("StateReviewRoute", None, None, render=("review build only: shows each state card once", [
    "Render every card of HF-CUS-23 once with fixed sample data; the route is not built in the customer build."]))
cls("IdleNotice", None, None, render=("draws the Are you still there notice over a dimmed screen", [
    "Show the heading, I'm still here, Exit session and the counter; the counter is red in the last 5 seconds.",
    "Texts come from the language files (en, hi); no personal detail is shown."]))
cls("ConfirmDialog", None, None, render=("draws a confirmation with two choices", [
    "Show the title and text passed in, a confirm and a cancel button; focus starts on cancel.",
    "Close on cancel or Escape; call onConfirm once only."]))
cls("MenuRow", None, None, render=("draws one menu row", [
    "Show the label, the value when given (for example the language) and the arrow; the row is one button.",
    "A row marked disabled is not a button."]))
cls("useExitSession", None, None, exit=("saves, ends and clears, then shows Session ended", [
    "Flush the offline queue (OfflineAnswerQueue.flush) so that the progress is saved first.",
    "Call SessionApi.end (API-AUTH-05); DeviceDataCleaner.clear removes the personal details from the device.",
    "Open Session ended; on a failed call clear the screen and retry when the connection returns."]))
cls("useIdleTimer", None, None, reset=("restarts the idle count after use", [
    "On touch, key or voice use clear the timers and start the idle count again from the idle seconds of useSession."]))
cls("useKioskReturn", None, None, start=("returns a kiosk to the entry after Session ended", [
    "When the device is a kiosk show the automatic return bar and count the return seconds from the settings.",
    "At zero go to the entry (API-AUTH-09 page); a phone shows the come back any time line and does not return."]))
cls("useSession", None, None, query=("reads the session summary for any screen", [
    "Query SessionApi.read (API-AUTH-06) with the shared query key; cache it for the idle and notice seconds.",
    "Give name, language, idle seconds and notice seconds; a 401 goes to SessionExpiredHandler."]))
cls("SessionApi", None, None,
    read=("reads the session summary", ["GET API-AUTH-06 through the shared request layer; return name, language, idleSeconds, noticeSeconds."]),
    end=("ends the session", ["POST API-AUTH-05 with an Idempotency-Key; expect 204; the cookies are cleared by the server."]))
cls("ProgressApi", None, None,
    read=("reads the progress", ["GET API-PRG-02 through the shared request layer; return stage and tip states only."]),
    save=("saves one tip or step", ["PUT API-PRG-04 with an Idempotency-Key made once per action and kept for a retry; offline goes to OfflineAnswerQueue."]))
cls("ConnectionStatus", None, None,
    online=("tells whether the device is online", ["Read navigator.onLine and the last failed request; return true only when both agree."]),
    onChange=("calls back when the connection changes", ["Listen to the online and offline events; call each listener with the new state; return an unsubscribe function."]))
cls("EncryptedQueueStore", None, None,
    put=("stores one queued item encrypted", ["Encrypt the item with the session key (Web Crypto) and store it in IndexedDB with its Idempotency-Key."]),
    takeAll=("returns and removes all queued items", ["Read all rows in order, decrypt them, remove them in one transaction, return them."]),
    wipe=("removes everything stored", ["Delete the store; called on exit and when the session ends so that nothing stays on the device."]))
cls("OfflineAnswerQueue", None, None, flush=("sends the queued items once each", [
    "EncryptedQueueStore.takeAll, then send each item in order with its own key.",
    "An item that fails is put back; stop at the first network failure; never send one twice."]))
cls("SessionEndedUxCheck", None, None, checkBackButton=("checks the Back button after the session ended", [
    "End the session, press Back; assert no earlier screen, name or number is shown and the entry is offered."]))

Path(__file__).with_name("pseudo_cus02_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
