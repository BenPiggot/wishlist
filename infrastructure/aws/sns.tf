resource "aws_sns_topic" "wishlist_alert_item_found" {
  name = "${var.project_name}-alert-item-found"

  tags = {
    Environment = var.environment
    Project     = var.project_name
  }
}

resource "aws_sns_topic_subscription" "on" {
  topic_arn = aws_sns_topic.wishlist_alert_item_found.arn
  protocol  = "lambda"
  endpoint  = aws_lambda_function.onItemFound.arn
}

resource "aws_lambda_permission" "on_item_found" {
  statement_id  = "AllowSnsInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.onItemFound.function_name
  principal     = "sns.amazonaws.com"
  source_arn    = aws_sns_topic.wishlist_alert_item_found.arn
}

resource "aws_sns_topic_subscription" "email" {
  topic_arn = aws_sns_topic.wishlist_alert_item_found.arn
  protocol  = "email"
  endpoint  = var.notification_email
}