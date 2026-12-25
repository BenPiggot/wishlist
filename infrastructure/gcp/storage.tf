resource "google_storage_bucket" "function_artifacts" {
  name     = "${var.gcp_project}-function-artifacts"
  location = var.gcp_region
  project  = var.gcp_project

  force_destroy = false

  public_access_prevention = "enforced"

  uniform_bucket_level_access = true

  depends_on = [google_project_service.storage_api]

}

locals {
  functions = toset([
    "createItem", "listItems", "markFound", "onItemFound"
  ])
}

data "archive_file" "function" {
  for_each    = local.functions
  type        = "zip"
  source_dir  = "${path.module}/../../dist/gcp/${each.key}"
  output_path = "${path.module}/../../dist/gcp/${each.key}.zip"
}

resource "google_storage_bucket_object" "function" {
  for_each = local.functions
  name     = "${each.key}-${data.archive_file.function[each.key].output_md5}.zip"
  bucket   = google_storage_bucket.function_artifacts.name
  source   = data.archive_file.function[each.key].output_path
}