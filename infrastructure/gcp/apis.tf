resource "google_project_service" "pubsub_api" {
  project = var.gcp_project
  service = "pubsub.googleapis.com"

  disable_on_destroy = false
}

resource "google_project_service" "functions_api" {
  for_each = toset([
    "cloudfunctions.googleapis.com",
    "cloudbuild.googleapis.com",
    "eventarc.googleapis.com",
    "run.googleapis.com",
    "artifactregistry.googleapis.com",
    "iam.googleapis.com"
  ])

  service = each.value
  project = var.gcp_project

  disable_on_destroy = false
}

resource "google_project_service" "storage_api" {
  project = var.gcp_project
  service = "storage.googleapis.com"

  disable_on_destroy = false
}
