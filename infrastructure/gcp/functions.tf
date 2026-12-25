

resource "google_cloudfunctions2_function" "wishlist" {
  name     = "wishlist-api"
  location = var.gcp_region

  # Other function configuration ...

  service_config {
    service_account_email = google_service_account.wishlist_api.email
    project               = var.gcp_project

    # Other configuration ...
  }
}