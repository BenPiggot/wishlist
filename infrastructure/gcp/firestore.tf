# Enable Firestore API
resource "google_project_service" "firestore_api" {
  project = var.gcp_project
  service = "firestore.googleapis.com"

  disable_on_destroy = false
}
resource "google_firestore_database" "default" {
  project     = var.gcp_project
  name        = "(default)"
  location_id = var.firestore_location
  type        = "FIRESTORE_NATIVE"

  depends_on = [google_project_service.firestore_api]
}