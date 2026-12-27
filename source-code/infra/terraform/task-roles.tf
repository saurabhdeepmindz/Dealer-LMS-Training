# @file    task-roles.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/task-roles.tf
# @lld-synced   v0.1
# @status       built
# @subtask ST-PLT01-014-IN-03
# @story   US-PLT01-014
# @contract none
# @author  Platform team
# @version 0.1.0
# @since   2026-12-27
#
# LeastPrivilegeRoles: no wildcard). Secure settings, transport, encryption, least rights. In plain words: Services do not run as administrator; cloud rights limited, no wildcard.

# class LeastPrivilegeRoles
# LeastPrivilegeRoles: no wildcard). Secure settings, transport, encryption, least rights.
# In plain words: Services do not run as administrator; cloud rights limited, no wildcard.
#
# @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-IN-03
# @story    US-PLT01-014
# @subtask  ST-PLT01-014-IN-03
# @contract none
# @ac       AC-US-PLT01-014-05
# @owasp A05 AC-SEC-PLT-32
# @dependencies none (framework only)

# method no wildcard)
# LeastPrivilegeRoles.no wildcard): no wildcard) of LeastPrivilegeRoles.
# In plain words: no wildcard) of LeastPrivilegeRoles.
#
# @story    US-PLT01-014
# @subtask  ST-PLT01-014-IN-03
# @contract none
# @ac       AC-US-PLT01-014-05

# method limitRights
# LeastPrivilegeRoles.limitRights: Services do not run as administrator; cloud rights limited, no wildcard
# In plain words: Services do not run as administrator; cloud rights limited, no wildcard
#
# @story    US-PLT01-014
# @subtask  ST-PLT01-014-IN-03
# @contract none
# @ac       AC-US-PLT01-014-05

# In plain words: one role for the running services. It can be taken only by the container service, may read and
# write files in the file store, may use the one data key, and writes logs through the write-only policy of the log
# store. Every action and every resource is named; there is no administrator policy.
data "aws_iam_policy_document" "service_assume" {
  statement {
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = ["ecs-tasks.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "service" {
  name               = "dealer-lms-${var.environment}-service"
  assume_role_policy = data.aws_iam_policy_document.service_assume.json
}

data "aws_iam_policy_document" "service_rights" {
  statement {
    sid       = "ReadWriteFiles"
    actions   = ["s3:GetObject", "s3:PutObject"]
    resources = ["${aws_s3_bucket.files.arn}/*"]
  }

  statement {
    sid       = "UseDataKey"
    actions   = ["kms:Decrypt", "kms:GenerateDataKey"]
    resources = [aws_kms_key.data.arn]
  }
}

resource "aws_iam_policy" "service_rights" {
  name   = "dealer-lms-${var.environment}-service-rights"
  policy = data.aws_iam_policy_document.service_rights.json
}

resource "aws_iam_role_policy_attachment" "service_rights" {
  role       = aws_iam_role.service.name
  policy_arn = aws_iam_policy.service_rights.arn
}

resource "aws_iam_role_policy_attachment" "service_logs" {
  role       = aws_iam_role.service.name
  policy_arn = aws_iam_policy.log_writer.arn
}
