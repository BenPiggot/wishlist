output "create_item_url" {
  description = "URL of the createItem function"
  value       = google_cloudfunctions2_function.create_item.service_config[0].uri
}

output "list_items_url" {
  description = "URL of the listItems function"
  value       = google_cloudfunctions2_function.list_items.service_config[0].uri
}

output "mark_item_as_found_url" {
  description = "URL of the markItemAsFound function"
  value       = google_cloudfunctions2_function.mark_item_as_found.service_config[0].uri
}

output "pubsub_topic_name" {
  description = "Name of the Pub/Sub topic for found items"
  value       = google_pubsub_topic.item_found.name
}

output "on_item_found_function_name" {
  description = "Name of the onItemFound function, for reading its logs"
  value       = google_cloudfunctions2_function.on_item_found.name
}