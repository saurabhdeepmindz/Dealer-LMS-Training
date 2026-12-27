# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-STF-01 that the LLD steps tables do not describe.
Run:  python pseudo_stf01_notes.py   -> writes pseudo_stf01_notes.json (read by build_pseudo_stf01.py --notes).
Every line comes from the stories, the contracts and the LLD of this epic; lines that are suggestions are marked (suggested)."""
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


# NOTES-START

def fe(name, plain, steps, method="render"):
    cls(name, plain, None, **{method: (plain.rstrip(".").lower(), steps)})

# ---------------------------------------------------------------- back end
cls("OutsideAddresses", "Fixed list of the outside targets; this slice adds the target name 'email'.",
    list=("lists the fixed outside targets", [
        "Add the target name 'email' with its address read from configuration (the provider is chosen in the HLD, TBD-STF01-01); no address is ever taken from a request or a user (A10).",
        "OutsideCallClient.call accepts only names on this list."]))
cls("RoleCatalogue", "Reads the five role rows once and answers permissions, menu items and assignable roles.",
    load=("reads every role row once and keeps it", [
        "Read all rows of StaffRoleRepository.all once and keep them in memory; the five roles are Platform Administrator, Tenant Administrator, Content Owner, Dealer Administrator, Dealer Staff.",
        "The two dealer roles exist as rows only; their sign-in comes in a later phase."]),
    permissionsOf=("returns the permissions of one role code", [
        "Run the lookup inside FailClosedRunner.run: a missing table or an unknown role code returns no permissions, and SecurityEventEmitter.emit writes a security-log entry (AC-SEC-STF01-X-02).",
        "Return a copy so the caller cannot change the cached row."]),
    menuFor=("returns the menu items of one role", [
        "Return the menu items stored on the role row; the menu is only a convenience for the screen, every route is checked again on the server."]),
    assignableBy=("returns the roles a caller may give to another user", [
        "Take the caller's role level; return the roles at that level or below with code, plain description and the flag 'may give' (RoleLevelPolicy rule); used by API-ACC-07."]),
    refresh=("reloads the role rows after a role row changes", [
        "Call load again and replace the cache in one step; called by the migration, the seed or a platform action after a role row changes."]))
cls("AdministratorFloorPolicy", "Keeps at least one active tenant administrator and stops self-removal.",
    assertNotSelf=("refuses a change that a user makes to their own account", [
        "Compare the target user id with the caller id from the token; when equal throw SelfRemovalException (error code SELF_REMOVAL).",
        "Applies to role change and deactivate; the answer is the standard error body."]))
cls("PasswordAgePolicy", "Decides whether a staff password is older than the allowed age.",
    isExpired=("tells whether the password has expired", [
        "Take passwordChangedAt of the user and the maximum age from StaffAuthConfig (suggested 90 days, to confirm); expired when now is later than passwordChangedAt plus the age.",
        "A user who has never changed the password counts from the creation or invitation-accept date; StaffSignInService.signIn sets passwordExpired and issues no session when this returns true."]))
cls("RoleLevelPolicy", "A user may act only at their own level or below.",
    assertMayGrant=("refuses a role above the caller's own level", [
        "Read the level of the caller's role and of the role asked from RoleCatalogue; throw RoleNotAllowedException (403) when the role asked is higher.",
        "Used by invite, change role and the guard; the role comes from the verified token, never from the body (AC-SEC-STF01-39-02)."]))
cls("FirstStepProofService", "Holds the single-use proof between the password step and the one-time code step.",
    issue=("creates the short-lived proof after a right password", [
        "TokenFactory.create; store only TokenFactory.hashForStore in the cache with the proof seconds from StaffAuthConfig (CachePort.setIfAbsent).",
        "Write the proof as a short-lived cookie (platform request R-2); the value is never logged."]),
    consume=("uses the proof once", [
        "Hash the cookie value and read it from the cache; refuse when absent, already used or older than the proof seconds.",
        "Delete the entry in the same call so a second use fails (AC-SEC-STF01-41-02)."]))
cls("MailTemplateRenderer", "Fills the invitation or reset text with the inserted values.",
    render=("builds the mail text from a template and values", [
        "Read the text template of the mail type (staff-invitation or staff-reset); insert who invited, programme name, link, days; every inserted value passes SafeHeaderValue.clean.",
        "Return subject and body; the link value exists only in memory and is not logged."]))
cls("SignInScopeResolver", "Decides whether a call is for the platform console or a tenant console, and which tenant.",
    resolve=("returns the console and the tenant of a public call", [
        "Read the host through TenantResolverPort.resolveFromHost (LLD-EPIC-PLT-02); the platform host gives the platform console, a tenant host gives that tenant.",
        "An unknown host throws the standard not-found answer; the tenant never comes from the body, path or query (AC-SEC-STF01-41-03)."]))
cls("StaffMailSender", "Hands the invitation and reset mails to the e-mail service.",
    sendInvitation=("sends the invitation mail for one ticket", [
        "Take the InvitationTicket (user id, link value in memory); OutboxWriter.add the effect 'staff-mail' of type invitation after the commit; return the hand-off result so EPIC-TNT-01 can show it.",
        "Never store or log the link value."]),
    sendReset=("sends the password-reset mail", [
        "OutboxWriter.add the effect 'staff-mail' of type reset with the user id and the link held in memory; the call does not tell the caller whether the address exists."]))
cls("StaffRolesSeed", "Inserts the five role rows with permissions and menu items.",
    run=("writes the five role rows if they are missing", [
        "For each of the five role codes insert the row (code, name, level, permissions, menu items, plain description) when it is not there; running twice changes nothing.",
        "Call RoleCatalogue.refresh when a row is written."]))
cls("StaffRbacMatrix", "Entries of the staff routes for the permission matrix test.",
    register=("adds the staff routes to the permission matrix", [
        "Add every staff route (API-ACC-01 to 07, API-STA-03, 04, 08) with the roles that may call it; every other role and a call with no session are refused with the standard error (AC-SEC-STF01-39-01).",
        "Each refusal gives a security-log entry."]))
cls("StaffTenancyProbe", "Entries of staff data for the tenant-separation test.",
    register=("adds the staff data to the tenant probe", [
        "Add staff_user, staff_invitation and staff_mail_record: a caller of tenant B reads nothing of tenant A (AC-SEC-STF01-25-03)."]))

# ---------------------------------------------------------------- front end (phase 2)
cls("PlatformSignInRoute", "Route file of the platform sign-in (PLT-41, phase 2); a thin wrapper.", [
    "Return PlatformSignInPage only; no logic here (F1)."])
cls("TenantSignInRoute", "Route file of the tenant staff sign-in (TEN-25, phase 2); a thin wrapper.", [
    "Return TenantSignInPage only; no logic here (F1)."])
cls("UsersRolesRoute", "Route file of the users and roles list (TEN-39, phase 2); a thin wrapper.", [
    "Return UsersRolesPage only; the permission check is done by the console layout and the server (F1)."])
fe("PlatformSignInPage", "Platform administrator sign-in page (PLT-41, phase 2): states main, wrong password or code, locked account.", [
    "Draw the platform frame with the title 'Platform administrator' and no side menu, then StaffSignInForm with the code field and SignInAlert.",
    "Show the note under the form as static text.",
    "All text through the text helper; server texts through OutputEncoder."])
cls("StaffSignInForm", "Sign-in form shared by the platform and the tenant pages (phase 2).", None,
    render=("draws the sign-in form", [
        "Draw user name, password, the one-time code field (platform page only), Sign in and Forgot password; fields are checked by signInSchema with react-hook-form.",
        "The password field is never filled from stored data and never logged."]),
    submit=("sends the sign-in", [
        "Validate with signInSchema; call useStaffSignIn.signIn; disable the button while the call runs.",
        "Hand the outcome (error code, tries left, locked until) to SignInAlert; clear the password field after a failure."]))
fe("SignInAlert", "Alert above the sign-in form (danger or warning).", [
    "Choose the text from the standard error code (401, 403, 423); never show raw server text.",
    "Show 'tries left' only when the server gives it; for locked show the minutes left from lockedUntil."])
cls("signInSchema", "Checks the sign-in fields before the call.", None,
    parse=("checks user name, password and code", [
        "User name: not empty, e-mail shape; password: 1 to 128 characters (the policy is not shown to a stranger, P-6); code: 6 digits when the field is shown.",
        "Return field errors; the server checks again."]))
cls("StaffAuthApi", "The calls of the staff sign-in screens.", None,
    signIn=("calls API-STA-01", ["POST sign-in through the shared api client with a new Idempotency-Key; return the typed answer (secondStepRequired, passwordExpired)."]),
    secondStep=("calls API-STA-02", ["POST the code with the first-step proof cookie; return the typed answer."]),
    forgot=("calls API-STA-05", ["POST the e-mail; the answer is always 202; show the same message whatever the address."]),
    reset=("calls API-STA-06", ["POST the link value and the new password; the value comes from the address and is not stored."]),
    me=("calls API-STA-08", ["GET who am I (name, role, menu, tenant); used for the menu and for '(you)' in the users list."]),
    refresh=("calls API-STA-03", ["POST refresh; the shared client retries once after a 401 and then goes to sign-in."]),
    signOut=("calls API-STA-04", ["POST sign-out; clear the client cache after the call."]))
cls("ExpiredPasswordPage", "Page to set a new password when the old one has expired (TEN-25 state 'password expired', phase 2).", None,
    render=("draws the new-password form", [
        "Draw the title 'Set a new password' and the line with the user name (through OutputEncoder); form: new password, repeat, Save.",
        "Show the policy text from PasswordPolicy (P-6)."]),
    submit=("sends the new password", [
        "Validate with passwordSchema; call usePasswordChange.change (stand-in until TBD-STF01-02); on success go to sign-in with a notice; on error show the standard message."]))
cls("passwordSchema", "Checks a new password and its repeat.", None,
    parse=("checks the two fields", [
        "Both fields required; they must be equal; length and rules from PasswordPolicy (platform); return field errors only, never the value."]))
cls("TenantSignInPage", "Tenant staff sign-in page (TEN-25, phase 2).", None,
    render=("draws the tenant sign-in page", [
        "Read the programme name and logo from TenantProvider; draw StaffSignInForm without the code field and SignInAlert; show locked minutes from lockedUntil."]))
fe("UsersRolesPage", "Users and roles page (TEN-39, phase 2): states main, invitation expired, only one administrator left, invite user.", [
    "Draw the page head with the Invite user button (opens InviteUserPanel), the UserTable, the warning when a row is expired and RoleHelpCard.",
    "Data from useUsers; server texts through OutputEncoder."])
fe("RoleHelpCard", "Card 'What each role can do' (phase 2).", [
    "Read the role list through useUsers.roles (API-ACC-07); show each role with its plain description as text through OutputEncoder."])
fe("InviteUserPanel", "Drawer 'Invite user' (phase 2).", [
    "Draw name, e-mail, role (from the assignable list) and the description of the chosen role; submit as in the LLD step."])
fe("RowMenu", "Row actions of the users table (phase 2).", [
    "Show Change role, Remove and Resend invitation by the status of the row; the server decides what is allowed."])
cls("ChangeRoleDialog", "Change role panel (not drawn, TBD-STF01-06; phase 2).", None,
    render=("draws the change-role panel", [
        "Show the role list from the assignable roles; the chosen role is only a suggestion to the server (RoleLevelPolicy decides). Not drawn yet: use the ConfirmDialog look (suggested)."]),
    submit=("sends the new role", [
        "Call useChangeRole.change with a new Idempotency-Key; on LAST_ADMINISTRATOR or SELF_REMOVAL show the message of the error code; on success refresh the list."]))
fe("RemoveUserDialog", "Modal to remove a user and the 'only one administrator left' message (phase 2).", [
    "Use the shared ConfirmDialog; second confirmation before calling useRemoveUser.remove; show the message of the error code when the server refuses."])
cls("useUsers", "Reads the staff list and the role list (phase 2).", None,
    list=("reads one page of users", ["Call UsersApi.list with page, size, sort and search through the shared query client; server paged (B19, F22); return loading, error, data."]),
    roles=("reads the roles", ["Call UsersApi.roles (API-ACC-07); the data holds code, plain description and may-give flag."]))
cls("useInviteUser", "Sends an invitation or a new invitation (phase 2).", None,
    invite=("invites a user", ["Call UsersApi.invite with a new Idempotency-Key; on success refresh the user list."]),
    resend=("sends the invitation again", ["Call UsersApi.resend with a new Idempotency-Key; on success refresh the user list."]))
cls("useChangeRole", "Changes the role of a user (phase 2).", ["Call UsersApi.changeRole with a new Idempotency-Key; on success refresh the list; return the error code on failure."])
cls("useRemoveUser", "Deactivates a user (phase 2).", ["Call UsersApi.deactivate with a new Idempotency-Key; on success refresh the list; return the error code on failure."])
cls("inviteUserSchema", "Checks the invite form (phase 2).", None,
    parse=("checks name, e-mail and role", ["Name and e-mail required, e-mail shape, role one of the assignable codes; return field errors; the server checks again."]))
cls("UsersApi", "The calls of the users and roles screens (phase 2).", None,
    list=("calls API-ACC-01", ["GET users with page, size, sort, search through the shared api client."]),
    roles=("calls API-ACC-07", ["GET the role list."]),
    invite=("calls API-ACC-02", ["POST name, e-mail, role with Idempotency-Key."]),
    resend=("calls API-ACC-03", ["POST resend for one user id with Idempotency-Key."]),
    changeRole=("calls API-ACC-04", ["PUT the new role for one user id with Idempotency-Key."]),
    deactivate=("calls API-ACC-05", ["POST deactivate for one user id with Idempotency-Key."]),
    reactivate=("calls API-ACC-06", ["POST reactivate for one user id with Idempotency-Key; no screen uses it yet (TBD-STF01-06)."]))

# NOTES-END

Path(__file__).with_name("pseudo_stf01_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
