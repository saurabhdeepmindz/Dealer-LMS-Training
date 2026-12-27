# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-PLT-02 that the LLD steps tables do not describe.
Run:  python pseudo_plt02_notes.py   -> writes pseudo_plt02_notes.json (read by build_pseudo_plt02.py --notes).
Every line comes from the stories and the LLD of this epic (slices 4, 5, 8, 12); suggestions are marked (suggested)."""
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
IN = "Infrastructure code, not application code. "
cls("InfrastructureModules", IN + "Holds the shared building blocks of the three environments: network, services, data, storage, queue, cache and key service.",
    provision=("builds each block once for every environment", [
        "Declare one module per block (network, services, data, storage, queue, cache, key service); each takes the environment name and tenant group as inputs.",
        "No block holds an environment value; the values come from EnvironmentStacks, so dev, UAT and production differ only by input."]))
cls("EnvironmentStacks", IN + "Composes the modules into dev, UAT and production, each with its own services and data.",
    compose=("builds three separate environments from the same modules", [
        "For each of dev, uat and production, call InfrastructureModules.provision with that environment's inputs; no service or database is shared between environments.",
        "Keep one state file per environment; a change is planned with PlanCheck.run before it is applied."]))
cls("CostTags", IN + "Tags every resource with environment, tenant group and service so that cost can be read per tenant group.",
    tag=("puts the three tags on every resource", [
        "Set default tags environment, tenantGroup and service at the provider level so that no resource is left untagged.",
        "DeploymentRole limits the pipeline to resources that carry the platform tag, so these tags are also a safety rule."]))
cls("DeliveryNetworkSettings", IN + "Configures the content delivery network in front of the video and file storage (the choice of provider is open, D-03).",
    configure=("sets the origin, the cache rules and https only", [
        "Declare the origin as the storage bucket; the bucket is not public and only the network may read it.",
        "Cache videos and files by path with a time stated in the settings; redirect or refuse plain HTTP (TransportAndEncryption).",
        "A file address that expired answers with the standard error (FileAddressExpiredException of LLD-EPIC-CNT-01); this module only forwards."]))
cls("PlanCheck", "A script that reads the infrastructure plan before it is applied.",
    run=("stops the release when the plan is unsafe", [
        "Run the plan for the environment and read its output; fail with a clear message if it would destroy a data store, open a public bucket or change another environment.",
        "Print the resources to be added, changed and removed so the approver can read them (ReleaseApproval)."]))
cls("RollingDeploy", "A pipeline stage that replaces the service tasks one at a time.",
    deployTaskByTask=("keeps at least two customer-api tasks in service", [
        "For each task: start the new task, wait until it is ready, then stop one old task; never drop below two customer-api tasks in service.",
        "After each task call HealthWatch.watchReadiness; stop the loop at the first failure and call HealthWatch.rollBack."]))
cls("PlannedStopNotice", "A pipeline stage that tells customers before a planned stop.",
    announce=("gives notice before work that stops the service", [
        "Before a release that needs a stop, post the notice through the shared notice channel with the date and length of the stop (3 days ahead, open point P-4).",
        "If the notice is not sent the stage fails and the release waits."]))
cls("ReleaseApproval", "A pipeline stage that waits for a named approver.",
    requireApprover=("holds the release until the approver says yes", [
        "Pause before UAT and production; only a named approver (TBD-PLT02-05) can continue; record who approved and when.",
        "An approval by the person who started the release alone is refused (OperatorAccess)."]))
cls("HealthWatch", "A pipeline stage that watches readiness after a deploy and rolls back.",
    watchReadiness=("polls API-HLT-02 for a stated time", [
        "After each task is replaced, call the readiness route (API-HLT-02) every few seconds for the time stated in the settings.",
        "Any 503 or no answer counts as a failure; return failed to the caller."]),
    rollBack=("puts the previous release back", [
        "Put the previous image back, stop the release and raise the alarm through PlatformAlarmRules (slice 11).",
        "Write the reason and the release id in the pipeline log."]))
cls("ReleasePipeline", "The Jenkinsfile: build, test, deploy and the gate between them.",
    build=("builds the images once", [
        "Install, lint and build once; tag the image with the commit id; the same image goes to every environment."]),
    test=("runs every test group before the gate", [
        "Run unit, integration and the platform security checks; any failure stops the pipeline."]),
    deploy=("deploys in order dev, UAT, production", [
        "Call PlanCheck.run, then RollingDeploy for dev; UAT and production wait for ReleaseApproval.requireApprover."]),
    gate=("stops a change that skipped review or tests", [
        "Refuse to deploy a commit that has no reviewed merge request (branch rule of LLD-EPIC-PLT-01 slice 15) or whose tests did not all pass."]))
cls("ProcessedMessageRepository", None, None,
    insertIfAbsent=("records a message id once and tells if it was new", [
        "Insert (tenant_id from TenantContext, message_key, handled_at) with a unique key on tenant_id and message_key.",
        "Return true if the row was inserted and false if the key already existed; the caller skips the work on false (safe repeat)."]),
    purgeOlderThan=("removes old records", [
        "Delete rows older than the stated number of days for the tenant, in small batches; return the count; called by a timed job."]))
cls("JobStatusRepository", None, None,
    insert=("creates the status row of a job", [
        "Insert (tenant_id from TenantContext, type, state queued, created_at); return the job id."]),
    update=("moves a job to its next state", [
        "Update state (queued, running, done, failed) and result_ref for the job id with the tenant filter on; refuse a move backwards from done or failed."]),
    find=("reads one job", [
        "Read the row by id through BaseModel.forTenant; return nothing when the job is of another tenant or absent."]))
cls("AnswerQualityResultRepository", None, None,
    save=("stores one monthly measure", [
        "Insert month, audited, correct, unsafe_list_ref and decision (approved, held) with tenant_id from TenantContext; one row per tenant and month."]),
    findByMonth=("reads the measures of one month", [
        "Read the row of the stated month through BaseModel.forTenant; return nothing when none."]),
    latest=("reads the newest result", [
        "Read the row of the most recent month; used by the launch gate (TBD-PLT02-03 is the measuring source, a stand-in answers until it exists)."]))
cls("ServiceTaskSettings", IN + "Sets the least rights of every service task.")
cls("EnvironmentSecretsLayout", IN + "Lays out one secrets path per environment and tenant.")
cls("TransportAndEncryption", IN + "Forces https and encryption at rest in every environment.")
cls("DeploymentRole", IN + "Limits what the pipeline's cloud role can change.")
cls("EdgeRateRules", IN + "Sets the firewall limits in front of the application.")
cls("OperatorAccess", IN + "Limits who may change an environment, deploy or read production logs.")
cls("EnvironmentLogStore", IN + "Sets up the log store: append-only writing, 90 days kept, separate read role.")

# NOTES-END

Path(__file__).with_name("pseudo_plt02_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
