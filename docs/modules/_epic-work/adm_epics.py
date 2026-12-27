P='01-Platform-Administrator'; T='02-Tenant-Administrator'; C='03-Content-Owner'
# eid: (module, folder, name, frs, screens[(hf_folder, hf_code, nn)], who, interface)
EPICS = {
 'EPIC-STF-01': ('STF','staff-signin-roles','Staff sign-in, roles and permissions',['FR-014'],[(P,'PLT','41'),(T,'TEN','25'),(T,'TEN','39')],'Platform administrator, tenant administrator',False),
 'EPIC-TNT-01': ('TNT','tenant-onboarding-lifecycle','Tenant onboarding and lifecycle',['FR-001','FR-002'],[(P,'PLT','42'),(P,'PLT','43'),(P,'PLT','44')],'Platform administrator',False),
 'EPIC-TNT-02': ('TNT','models-limits-metering','Models, avatar mapping, limits and usage metering',['FR-005','FR-006'],[(P,'PLT','45'),(P,'PLT','46'),(T,'TEN','38')],'Platform administrator, tenant administrator',False),
 'EPIC-TEN-01': ('TEN','branding-programme-settings','Branding and programme settings',['FR-004'],[(T,'TEN','33'),(T,'TEN','34')],'Tenant administrator',False),
 'EPIC-TEN-02': ('TEN','dealers-qr-channels','Dealers, QR codes and access channels',['FR-003','FR-007'],[(T,'TEN','35')],'Tenant administrator',False),
 'EPIC-TEN-03': ('TEN','results','Results: dashboard, customers, certificates register and summaries',['FR-042','FR-043','FR-044'],[(T,'TEN','26'),(T,'TEN','36'),(T,'TEN','37')],'Tenant administrator',False),
 'EPIC-CNT-01': ('CNT','lessons-content','Stages and lessons content',['FR-045'],[(C,'CNT','27'),(C,'CNT','28')],'Content owner',False),
 'EPIC-CNT-02': ('CNT','quiz-bank-import','Quiz question bank and import',['FR-048'],[(C,'CNT','29'),(C,'CNT','30'),(C,'CNT','40')],'Content owner',False),
 'EPIC-CNT-03': ('CNT','assistant-knowledge','Assistant knowledge: approved answers, vehicle information and review of unanswered questions (interface epic)',['FR-046','FR-047'],[(T,'TEN','31'),(C,'CNT','32')],'Content owner, tenant administrator',True),
 'EPIC-CNT-04': ('CNT','answer-videos','Answer videos (interface epic)',['FR-055'],[(C,'CNT','48')],'Content owner',True),
}
# later-phase epics: no screens drawn; back-end behaviour only (generator build_adm.py handles them)
LATE = {
 'EPIC-PLT-02': ('PLT','foundation-rollout-monitoring','Platform foundation, rollout and monitoring',['FR-008','FR-010'],[],'Platform owner, operations team',False),
 'EPIC-RWD-01': ('RWD','rewards-coupons-points','Rewards, coupons and loyalty points',['FR-033','FR-034','FR-035','FR-036','FR-037'],[],'Customer, dealer, tenant administrator (later phase)',False),
 'EPIC-DLR-01': ('DLR','dealer-dashboard-performance','Dealer dashboard, redemption tracking and performance',['FR-038','FR-039','FR-040','FR-041'],[],'Dealer (later phase)',False),
 'EPIC-INT-01': ('INT','public-api-keys-webhooks','Public API, API keys and webhooks',['FR-049','FR-050','FR-051'],[],'Outside systems, tenant administrator',False),
 'EPIC-INT-02': ('INT','connectors-id-file-import','Connector framework and customer ID file import',['FR-052','FR-053'],[],'Tenant administrator, outside systems',False),
}
EPICS.update(LATE)
