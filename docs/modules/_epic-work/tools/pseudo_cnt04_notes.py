# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-CNT-04 that the LLD steps tables do not describe.
Run:  python pseudo_cnt04_notes.py   -> writes pseudo_cnt04_notes.json (read by build_pseudo_cnt04.py --notes).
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
cls("ChatVideoController", "Thin door for the chat's video answers (TBD-CNT04-02: routes suggested).", None,
    modelAnswer=("takes a language-model answer to store", ["SignatureGuard and ReplayGuard refuse a call without a valid signature or session; tenant from the verified session; call ModelAnswerRecorder.record."]))
cls("ChatVideoTransformer", "Builds the answer body for the chat.", None,
    toAnswer=("builds the body", ["Return the answer text, the video and small-version addresses when there are any, and the read-aloud mark when there is no video or any address failed; no other field."]))
cls("AnswerVideoListPolicy", "Checks the list query of answer videos (API-CNT-25).", None,
    assertFilter=("checks the filters", ["SortFilterWhitelist.assertFilter for category, language and status; refuse an unknown value."]))
cls("AnswerVideoTransitions", "Allowed moves of an answer video (section 4.2).", None,
    table=("gives the move table", ["Draft to InReview, InReview to Draft, InReview or Draft to Published, Published to Retired, Retired to Draft, Draft or Retired to Removed; Removed is final."]))
cls("VideoLengthPolicy", "Checks the length of a video.", None,
    assertWithin=("checks the length", ["Refuse a video longer than the limit or with no readable length (limit value suggested)."]))
cls("VideoLinkPolicy", "Checks the link of a video to an approved answer.", None,
    assertOneFor=("checks one video for each answer and language", ["AnswerVideoRepository.existsFor with tenant, answer and language while not removed; if one exists throw VideoAlreadyLinkedException (409)."]),
    assertAnswerApproved=("checks the answer is approved", ["ApprovedAnswerReader.find (CNT-03); refuse when the answer is missing, of another tenant, or not approved."]))
cls("AnswerVideoFlagReader", "Tells the answer list which answers have a published video.", None,
    flagsFor=("returns one flag for each language", ["For the answer ids of a page, read published videos of the tenant and return a flag for English and Hindi; implements VideoFlagReaderPort of CNT-03."]))
cls("AnswerVideoQuery", "Reads the video list and the count cards.", None,
    tiles=("counts videos by state", ["AnswerVideoRepository.countByState with the tenant condition; return the cards."]))
cls("AnswerVideoReader", "Reads one video for the services.", None,
    find=("finds one video of the tenant", ["AnswerVideoRepository.findForTenant; another tenant gives not found."]))
cls("AnswerVideoService", "Registers, saves and removes answer videos.", None,
    save=("edits, publishes or retires", ["Read the video of the tenant.", "StatusTransitionPolicy.assertAllowed with AnswerVideoTransitions.table.", "For published: PublishPolicy.assertMayPublish, VideoLinkPolicy.assertAnswerApproved and preparation done or file playable.", "One transaction: update and AuditWriter.record with AnswerChangeSummary.between."]),
    remove=("removes a video", ["Set Removed, ShownFirstService.dropVideo, keep the file and the audit entries, one transaction."]))
cls("ShownFirstService", "Keeps the questions shown first (at most 8).", None,
    read=("reads the list", ["ShownFirstRepository.listFor with the tenant condition, in position order."]),
    dropVideo=("drops a video from the list", ["ShownFirstRepository.dropVideo in the caller's transaction; positions are closed up (suggested)."]))
cls("VideoAddressService", "Makes the short-lived video addresses.", None,
    addressFor=("makes one address", ["Read the stored file of the tenant, ChecksumGuard.verify (a changed file is refused), then FileAddressService.forChat."]))
cls("VideoBatchReport", "Builds the report of the bulk check.", None,
    add=("adds one file result", ["Record the file, the matched answer and language, and a status: ready, link later or refused with the reason."]),
    build=("builds the report", ["Return the three lists ready, link later and refused; save nothing."]))
cls("VideoLanguageCountSource", "Counts answers that miss a video language (for the language counter of CNT-01).", None,
    countMissing=("counts missing", ["Count approved answers of the tenant with no published video in English or Hindi."]))
cls("VideoNameMatcher", "Matches a file name to an answer code and language.", None,
    match=("reads code and language from the name", ["Parse the file name with a fixed pattern (point P-7, to confirm); never use the name as a path; no match gives link later."]))
cls("VideoPreparationService", "Prepares the small version of a video.", None,
    markFailed=("marks the preparation failed", ["Set preparation to failed with a reason; the handler retries a limited number of times."]))
def comp(name, plain, steps):
    cls(name, plain, None, render=("draws it", steps))
comp("ShownFirstCard", "Card for the questions shown first (CNT-48).", ["Show up to 8 questions in order; allow reorder and removal; send the whole list through AnswerVideoApi.replaceShownFirst."])
comp("UploadProgressCard", "Shows the progress of an upload (CNT-48, state upload in progress).", ["Show one line per file with the progress of useFileUpload; the refused state shows the reason from the check."])
comp("VideoCountTiles", "Count cards by state (CNT-48).", ["Show the counts of AnswerVideoApi.list tiles for each state."])
comp("VideoFilterBar", "Search and filters of the video list (CNT-48).", ["Show search, category, language and status; send them to AnswerVideoApi.list."])
comp("VideoTable", "Table of answer videos (CNT-48).", ["Show thumb, title, answer code, language, length, state; row actions publish, retire, remove; the empty state when none."])
comp("VideoThumb", "Picture of a video (CNT-48).", ["Show the picture of the video or a placeholder when none."])
cls("AnswerVideoSchema", "Checks the video form before it is sent (CNT-48).", None,
    parse=("checks the form", ["Require answer, language, title and file id; refuse anything else with a field error; the server checks again."]))
cls("AnswerVideoApi", "The calls of the answer videos screen (API-CNT-25 to 29).", None,
    list=("reads a page and the counts", ["GET the list route (API-CNT-25) through the shared api client."]),
    register=("registers an uploaded file", ["POST the register route (API-CNT-26) with an Idempotency-Key."]),
    save=("edits, publishes or retires", ["PUT the update route (API-CNT-27) with an Idempotency-Key."]),
    remove=("removes a video", ["DELETE the route (API-CNT-28); expect 204."]),
    replaceShownFirst=("replaces the shown-first list", ["PUT the list route (API-CNT-29) with at most 8 ids."]),
    check=("checks many files", ["POST the bulk check route (TBD-CNT04-01); nothing is saved."]))

# NOTES-END

Path(__file__).with_name("pseudo_cnt04_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
