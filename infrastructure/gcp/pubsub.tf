resource "google_pubsub_topic" "item_found" {
  name       = "${var.project_name}-alert-item-found"
  depends_on = [google_project_service.pubsub_api] # define in apis.tf
}
