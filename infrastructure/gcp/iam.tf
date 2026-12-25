data "google_project" "current" {}

resource "google_project_iam_member" "cloud_build" {
  project = var.gcp_project
  role    = "roles/cloudbuild.builds.builder"
  member  = "serviceAccount:${data.google_project.current.number}-compute@developer.gserviceaccount.com"
}
# Service account for the wishlist API
resource "google_service_account" "wishlist_api" {
  account_id   = "wishlist-api"
  display_name = "Wishlist API Service Account"
  description  = "Service account for the wishlist API function"
}

# Allow wishlist API to access Firestore
resource "google_project_iam_member" "wishlist_firestore" {
  project = var.gcp_project
  role    = "roles/datastore.user"
  member  = "serviceAccount:${google_service_account.wishlist_api.email}"
}

# Service account for notifications
resource "google_service_account" "notifications" {
  account_id   = "notifications"
  display_name = "Notifications Service Account"
  description  = "Service account for the notifications function"
}

# markItemAsFound publishes to this one topic
resource "google_pubsub_topic_iam_member" "wishlist_publisher" {
  topic  = google_pubsub_topic.item_found.name
  role   = "roles/pubsub.publisher"
  member = "serviceAccount:${google_service_account.wishlist_api.email}"
}