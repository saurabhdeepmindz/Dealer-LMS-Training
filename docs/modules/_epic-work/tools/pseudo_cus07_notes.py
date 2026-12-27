# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-CUS-07 that the LLD steps tables do not describe.
Run:  python pseudo_cus07_notes.py   -> writes pseudo_cus07_notes.json (read by build_pseudo_cus07.py --notes).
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

# ---------------------------------------------------------------- back end
cls("CertificateIdParamDto", "Checks the path value of the certificate routes (API-CRT-02, 03).",
    schema=("accepts one certificate id and nothing else", [
        "Declare certificateId as a UUID from the path; every other field or query value is refused by StrictValidationPipe.",
        "The id is only a lookup key: the service still checks that the certificate is the signed-in customer's own (not found otherwise)."]))
cls("SerialParamDto", "Checks the serial number of the public check (API-PUB-01).",
    schema=("accepts a serial number of the agreed form only", [
        "Declare serial as text of at most 32 letters, digits and hyphens (suggested; the format is not agreed, P-1, TBD-CUS07-01).",
        "A value that does not fit is not a validation error for the caller: it gets the same not-found answer as an unknown serial (AC-SEC-CUS-24-04)."]))
cls("CustomerApiModule", "Wires the customer API for the certificate routes.",
    imports=("adds the certificates library to the customer API", [
        "Import CertificatesModule so that CertificateController (API-CRT-01 to 03) and the public check controller can use the services.",
        "Bind CertificateIssuerPort for EPIC-CUS-06 and CertificateStorePort for EPIC-TEN-03 to the classes of this epic; in tests bind stand-ins."]))
cls("PdfAddressTransformer", "Shapes the answer of the PDF address call.",
    toView=("returns the address or the preparing state", [
        "Call ResponseMapper.map with the shape: state (ready or preparing), address, expiresAt (5 minutes after the call, P-10).",
        "Never add the storage path, the checksum or another customer's data."]))
cls("ShareTransformer", "Shapes the answer of the share call.",
    toView=("returns the share text, picture address and check link", [
        "Call ResponseMapper.map with the shape: text, pictureAddress (when ready), checkLink.",
        "No mobile number, dealer, full name or session value in any field (AC-SEC-CUS-17-04)."]))
cls("PublicCertificateTransformer", "Shapes the answer of the public check so that only the minimum leaves.",
    toView=("returns only the fields a stranger may see", [
        "Genuine answer: first name and last initial, issue date, issuer, programme and serial; nothing else (ResponseMapper.map with this shape).",
        "No mobile number, dealer, full name, certificate id or signed code in the answer (AC-SEC-CUS-24-06)."]))
cls("CertificateConfig", "Holds the platform defaults of the certificate; the tenant's design wins.",
    defaults=("lists the default certificate values", [
        "Serial format SR-<year>-<six digits> (suggested; not agreed, P-1), address validity 5 minutes (P-10), public check limit 30 a minute from one address (P-10), check alert threshold (suggested).",
        "The tenant's name, wording, logo and design are read by CertificateDesignReader, not kept here."]))
cls("PublicRoutes", "The written list of routes that need no session; this story adds the public check.",
    list=("adds the public check route to the written list", [
        "Add API-PUB-01 (check a certificate by serial), GET, as a public route; the tenant comes from the page address (TenantResolverPort).",
        "Every other certificate route stays closed without a valid session; PublicRouteList.isPublic reads this list only."]))
cls("CertificateStoreAdapter", "Implements CertificateStorePort of LLD-EPIC-TEN-03 over CertificateRepository; the register and revoke classes of that epic call it.", None,
    findPage=("lists the tenant's certificates a page at a time", [
        "Read through BaseModel.forTenant with the filters and page of the caller; return rows without the mobile number."]),
    findOne=("reads one certificate of the tenant", ["Read one row through forTenant; an id of another tenant is not found."]),
    countByStatus=("counts certificates per status", ["Count issued and revoked rows of the tenant through forTenant."]),
    markRevoked=("marks one certificate revoked", [
        "StatusTransitionPolicy.assertAllowed(CertificateTransitions.table, issued, revoked); store who and when; a revoked certificate answers not found on the public page."]))
cls("CertificatesIndex", "Public exports of the certificates library.",
    exports=("exports the services, ports and exceptions other epics may use", [
        "Export CertificateIssueService, CertificateStoreAdapter and the ports; do not export repositories or models (B3)."]))
cls("CertificatesModule", "Declares the providers of the certificates library.",
    providers=("registers services, repositories, policies and port bindings", [
        "List every class of this epic as a provider; bind PdfRenderPort and the message ports; in tests replace them with stand-ins."]))
cls("CertificateTransitions", "The written table of allowed certificate status changes.",
    table=("lists the allowed moves", [
        "Allowed: none to issued, issued to revoked. Anything else (for example issued back to not earned) is refused by StatusTransitionPolicy and the status stays (AC-SEC-CUS-07-X-02)."]))
cls("CertificateDesignReader", "Reads the tenant's certificate name, wording, logo and design.",
    read=("reads the design values", [
        "Read through TenantSettingsReader; with no values set return the placeholder wording and layout until the tenant approves its design (P-9, TBD-CUS07-04).",
        "Return plain text and a logo reference only; markup is made safe where it is printed."]))
cls("CertificateRenderer", None, None,
    renderShareImage=("makes the share picture", [
        "Draw the card (first name and last initial, serial, certificate name, QR code of the check link) as a picture through the render port; text as text only (OutputEncoder).",
        "No mobile number or dealer on the picture."]))
cls("CheckAnswerBuilder", None, None,
    genuine=("builds the genuine answer", [
        "Take first name, last initial, issue date, issuer, programme and serial; return only these through PublicCertificateTransformer.toView.",
        "The answer has the same fixed shape every time so that it carries nothing more (AC-SEC-CUS-24-08)."]),
    notFound=("builds the one not-found answer", [
        "Return one fixed body with the same text and size for an unknown serial, a badly formed one, a revoked one and a changed signed code (AC-SEC-CUS-24-04).",
        "Never include the serial the caller sent."]))
cls("CheckLinkService", "Makes the public check link used by the card, the PDF and the share.",
    build=("builds the link for one serial", [
        "Take the tenant's public address and the serial; add the signed code only if the owner decides so (P-2); return one address.",
        "The same link is used for the QR code, the share text and the PDF (ST-CUS07-002-BE-06)."]))
cls("SerialNumberService", None, None,
    isWellFormed=("checks the shape of a serial", [
        "Match the fixed pattern of CertificateConfig.defaults and nothing else; no database call, so an odd value costs nothing and gives the not-found answer."]))
cls("CertificateRbacEntries", "Entries of the certificate routes for the permission matrix test.",
    register=("adds the routes to the permission matrix", [
        "Add API-CRT-01 to 03 with the certificate permission: allowed for the Customer role, refused for other roles and for no session; API-PUB-01 is listed as public.",
        "Each refusal gives the standard error and a security-log entry."]))
cls("CertificateTenancyEntries", "Entries of the certificate data for the tenant-separation test.",
    register=("adds the certificate data to the tenant probe", [
        "Add certificate, certificate_file and serial_counter: a caller of tenant B reads nothing of tenant A; a customer cannot read another customer's certificate; the public check of tenant A never answers for a serial of tenant B."]))

# ---------------------------------------------------------------- front end
def fe(name, plain, steps, method="render"):
    cls(name, plain, None, **{method: (plain.rstrip(".").lower(), steps)})

fe("CertificateRoute", "Route file of the certificate on the phone (CUS-16); a thin wrapper.", ["Return CertificatePage only (F1). The signed-out check is done by CustomerLayout (LLD-EPIC-CUS-02)."])
fe("CertificateFullRoute", "Route file of the full certificate (CUS-17); a thin wrapper.", ["Return CertificateFullPage only (F1)."])
fe("ShareRoute", "Route file of the share screen (CUS-18); a thin wrapper.", ["Return SharePage only (F1)."])
fe("CheckRoute", "Route file of the public check page (CUS-24); a thin wrapper.", [
    "Return CheckPage only (F1); this route sits in the public group and needs no session; the serial from the QR code is read from the address by the page."])
cls("AddressMap", "The one list of screen addresses.", None,
    routes=("adds the certificate addresses", [
        "Add certificate, certificate/full, certificate/share and the public check address to ROUTES (F18); a component never writes an address as text."]))
fe("CertificatePage", "The certificate on the phone (CUS-16): states main, Hindi text, long name.", [
    "Read the certificate with useCertificate; when the state is not earned show CertificateNotEarnedPage instead.",
    "Draw the title Congratulations!, the assistant line with the first name from the session, the certificate card (name, date, serial, issuer, QrCode) with the placeholder note, and the buttons View full certificate and Share.",
    "A long name wraps inside the card; Hindi text follows the EN / हिं switch; all text as text (OutputEncoder) through useText."])
fe("QrCode", "The QR code on the certificate.", [
    "Draw the QR code of the check link given by the API (CheckLinkService.build); the component never builds the link.",
    "Give it a text alternative: Scan to check this certificate."])
fe("CertificateFullPage", "The full certificate (CUS-17): states main, preparing the PDF, download failed.", [
    "Read the certificate with useCertificate; show the title Your certificate, the large card and the note about the landscape PDF.",
    "Show PdfDownloadButton; the certificate stays viewable while the PDF is being made.",
    "A download failure shows the failed notice and keeps the certificate valid on screen."])
fe("PdfDownloadButton", "The Download PDF button.", [
    "On tap ask for the address with usePdfAddress; when the answer is preparing show Preparing... and the note, and ask again after a short wait.",
    "When the address arrives, open it to save the file; the address is time-limited and is never kept; on failure show the failed notice."])
fe("SharePage", "The share screen (CUS-18): states main, no app to share with, sharing cancelled.", [
    "Ask for the share data with certificateService.share (new Idempotency-Key); show a preview card and the heading Share with.",
    "Open the phone's own share sheet with the text, picture and check link; if it is closed without choosing show Sharing cancelled and let the customer share again.",
    "If the phone has no share option show ShareFallbackNotice (copy the link); Open the check page opens the public page (CUS-24)."])
fe("ShareFallbackNotice", "The notice shown when the phone has no app to share with.", [
    "Show the message and a Copy link button that copies the check link given by the API; confirm with a short note.",
    "(suggested) also offer the PDF download, as the epic says; to confirm."])
fe("CertificateNotEarnedPage", "The certificate not yet earned (CUS-19): state main.", [
    "Read the state with useCertificate and the progress with the progress hook of LLD-EPIC-CUS-02; show the title Your certificate is waiting and the assistant line.",
    "Draw CertificateSteps; the main button reads Go to the quiz when the quiz is not taken, Continue learning when the stages are not finished."])
fe("CertificateSteps", "The three steps before the certificate.", [
    "Show the steps from the API: 1 Awareness and Education, 2 Assessment (the quiz, with the pass mark), 3 Your certificate; each with its real state (done, not finished, not taken, not passed yet, opens when you pass).",
    "The step states come from the server, never from the device."])
fe("CheckPage", "The public check page (CUS-24): states main, genuine, not found, Hindi text.", [
    "Read the serial from the address; when present call checkService.check at once and show the result on the same page; otherwise show SerialInput.",
    "Show CheckResultCard for the answer; never show more than the API gave; the page has no session and keeps no data.",
    "Its language comes from the EN / हिं switch or the browser and is not saved (TBD-CUS07-12)."])
fe("CheckResultCard", "The result card of the public check.", [
    "Genuine: show This certificate is genuine with issuer, name (first name and last initial), date, serial and certificate name.",
    "Not found: show Certificate not found and the serial typed, as text (OutputEncoder); the same card for unknown, altered and revoked (AC-SEC-CUS-24-04)."])
fe("SerialInput", "The serial number field of the public check.", [
    "Show the field with the hint Enter the serial number printed on the certificate and the Check button.",
    "Check the shape with serialSchema before sending; an empty or odd value shows a field message and sends nothing."])
cls("certificateKeys", "The query keys of the certificate data.", None,
    all=("the root key", ["Return ['certificate']; every other key starts with it."]),
    current=("key of the customer's certificate", ["Return ['certificate', 'current']."]))
cls("useCertificate", "Reads the customer's certificate or the not-earned state (API-CRT-01).", None,
    query=("reads the certificate", [
        "Call certificateService.getCurrent through the shared api client with key certificateKeys.current; do not keep the data in local storage; return loading, error and data."]))
cls("usePdfAddress", "Asks for the signed PDF address (API-CRT-02).", None,
    query=("asks for the address", [
        "Call certificateService.pdfAddress with the certificate id when the customer taps Download; do not cache the address (it lasts 5 minutes)."]))
cls("serialSchema", "Checks a serial number before it is sent.", None,
    parse=("checks the serial", [
        "Accept the fixed pattern of the serial (same as the server) and refuse the rest with a field message; the server checks again."]))
cls("certificateService", "The calls of the certificate screens.", None,
    share=("asks for the share data", [
        "POST API-CRT-03 through the shared api client with a new Idempotency-Key; return text, picture address and check link."]))
cls("checkService", "The call of the public check page.", None,
    check=("checks a serial", [
        "GET API-PUB-01 with the serial; return genuine or not found; treat a 429 as a try-again-later message."]))

# NOTES-END

Path(__file__).with_name("pseudo_cus07_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
