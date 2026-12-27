# @file    encryption.tf
# @module  Infra
# @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
# @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
# @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/infra/terraform/encryption.tf
# @lld-synced   v0.1
# @status       built
# @subtask ST-PLT01-014-IN-02
# @story   US-PLT01-014
# @contract none
# @author  Platform team
# @version 0.1.0
# @since   2026-12-27
#
# EncryptionBaseline: storage settings). Secure settings, transport, encryption, least rights. In plain words: Encryption at rest on storage and backups; keys in the key service.

# class EncryptionBaseline
# EncryptionBaseline: storage settings). Secure settings, transport, encryption, least rights.
# In plain words: Encryption at rest on storage and backups; keys in the key service.
#
# @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-IN-02
# @story    US-PLT01-014
# @subtask  ST-PLT01-014-IN-02
# @contract none
# @ac       AC-US-PLT01-014-02
# @owasp A02 AC-SEC-PLT-07
# @dependencies none (framework only)

# method storage settings)
# EncryptionBaseline.storage settings): storage settings) of EncryptionBaseline.
# In plain words: storage settings) of EncryptionBaseline.
#
# @story    US-PLT01-014
# @subtask  ST-PLT01-014-IN-02
# @contract none
# @ac       AC-US-PLT01-014-02

# method encryptAtRest
# EncryptionBaseline.encryptAtRest: Encryption at rest on storage and backups; keys in the key service
# In plain words: Encryption at rest on storage and backups; keys in the key service
#
# @story    US-PLT01-014
# @subtask  ST-PLT01-014-IN-02
# @contract none
# @ac       AC-US-PLT01-014-02

variable "kms_deletion_window_days" {
  description = "Days a deleted key waits before it is removed for good (the service accepts 7 to 30; suggested: 30)."
  type        = number
  default     = 30

  validation {
    condition     = var.kms_deletion_window_days >= 7 && var.kms_deletion_window_days <= 30
    error_message = "The waiting time must be 7 to 30 days."
  }
}

data "aws_caller_identity" "current" {}

# In plain words: one key in the key service, rotated every year by the service; the file store and the backup vault
# use it; the database definition takes it from the output `data_key_arn` (storage_encrypted = true, kms_key_id).
resource "aws_kms_key" "data" {
  description             = "Encryption at rest for stored data, files and backups (${var.environment})."
  enable_key_rotation     = true
  deletion_window_in_days = var.kms_deletion_window_days
}

resource "aws_kms_alias" "data" {
  name          = "alias/dealer-lms-${var.environment}-data"
  target_key_id = aws_kms_key.data.key_id
}

resource "aws_s3_bucket" "files" {
  bucket = "dealer-lms-${var.environment}-files-${data.aws_caller_identity.current.account_id}"
}

resource "aws_s3_bucket_server_side_encryption_configuration" "files" {
  bucket = aws_s3_bucket.files.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm     = "aws:kms"
      kms_master_key_id = aws_kms_key.data.arn
    }

    bucket_key_enabled = true
  }
}

resource "aws_s3_bucket_versioning" "files" {
  bucket = aws_s3_bucket.files.id

  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_public_access_block" "files" {
  bucket                  = aws_s3_bucket.files.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_backup_vault" "platform" {
  name        = "dealer-lms-${var.environment}-backups"
  kms_key_arn = aws_kms_key.data.arn
}

output "data_key_arn" {
  description = "The key for encryption at rest. The database definition uses it (storage_encrypted = true, kms_key_id)."
  value       = aws_kms_key.data.arn
}
