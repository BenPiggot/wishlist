resource "aws_sns_topic" "wishlist_alert_item_found" {
  name = "${var.project_name}-wishlist-alert-item-found"

  tags = {
    Environment = var.environment
    Project     = var.project_name
  }
}