

resource "google_cloudfunctions2_function" "create_item" {
  name     = "${var.gcp_project}-create-item"
  location = var.gcp_region

  build_config {
    runtime     = "nodejs24"
    entry_point = "handler"
    source {
      storage_source {
        bucket = google_storage_bucket.function_artifacts.name
        object = google_storage_bucket_object.function["createItem"].name
      }
    }
  }

    depends_on = [google_project_service.functions_api, google_project_iam_member.cloud_build]
  service_config {
    service_account_email = google_service_account.wishlist_api.email
  }
}

resource "google_cloudfunctions2_function" "mark_item_as_found" {
  name     = "${var.gcp_project}-mark-item-as-found"
  location = var.gcp_region

  build_config {
    runtime     = "nodejs24"
    entry_point = "handler"
    source {
      storage_source {
        bucket = google_storage_bucket.function_artifacts.name
        object = google_storage_bucket_object.function["markFound"].name
      }
    }

  }

    depends_on = [google_project_service.functions_api, google_project_iam_member.cloud_build]

  service_config {
    service_account_email = google_service_account.wishlist_api.email
    environment_variables = {
      PUBSUB_TOPIC = google_pubsub_topic.item_found.id
    }
  }
}

resource "google_cloudfunctions2_function" "list_items" {
  name     = "${var.gcp_project}-list-items"
  location = var.gcp_region

  build_config {
    runtime     = "nodejs24"
    entry_point = "handler"
    source {
      storage_source {
        bucket = google_storage_bucket.function_artifacts.name
        object = google_storage_bucket_object.function["listItems"].name
      }
    }
  }

    depends_on = [google_project_service.functions_api, google_project_iam_member.cloud_build]
  service_config {
    service_account_email = google_service_account.wishlist_api.email
  }


}


resource "google_cloudfunctions2_function" "on_item_found" {
  name     = "${var.gcp_project}-on-item-found"
  location = var.gcp_region

  build_config {
    runtime     = "nodejs24"
    entry_point = "handler"
    source {
      storage_source {
        bucket = google_storage_bucket.function_artifacts.name
        object = google_storage_bucket_object.function["onItemFound"].name
      }
    }
  }

depends_on = [google_project_service.functions_api, google_project_iam_member.cloud_build]
  service_config {
    service_account_email = google_service_account.notifications.email
  }

  event_trigger {
    event_type            = "google.cloud.pubsub.topic.v1.messagePublished"
    pubsub_topic          = google_pubsub_topic.item_found.id
    service_account_email = google_service_account.notifications.email
  }

}

resource "google_cloud_run_service_iam_member" "on_item_found_invoker" {
  location = google_cloudfunctions2_function.on_item_found.location
  service  = google_cloudfunctions2_function.on_item_found.name
  role     = "roles/run.invoker"
  member   = "serviceAccount:${google_service_account.notifications.email}"
}

resource "google_cloud_run_service_iam_member" "public_invoker" {
  for_each = {
    create_item        = google_cloudfunctions2_function.create_item
    mark_item_as_found = google_cloudfunctions2_function.mark_item_as_found
    list_items         = google_cloudfunctions2_function.list_items
  }

  location = each.value.location
  service  = each.value.name
  role     = "roles/run.invoker"
  member   = "allUsers"
}