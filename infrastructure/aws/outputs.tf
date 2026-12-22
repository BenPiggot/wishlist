output "api_url" {
  description = "Base URL of the API Gateway"
  value       = aws_apigatewayv2_api.wishlist.api_endpoint
}

output "dynamodb_table_name" {
  description = "Name of the DynamoDB table"
  value       = aws_dynamodb_table.items.name
}

output "create_item_lambda_name" {
  description = "Name of the createItem Lambda function"
  value       = aws_lambda_function.createItem.function_name
}

output "list_items_lambda_name" {
  description = "Name of the listItems Lambda function"
  value       = aws_lambda_function.listItems.function_name
}

output "mark_found_lambda_name" {
  description = "Name of the markFound Lambda function"
  value       = aws_lambda_function.markFound.function_name
}

output "handle_item_found_lambda_name" {
  description = "Name of the handleItemFound Lambda function"
  value       = aws_lambda_function.handleItemFound.function_name
}

output "sns_topic_arn" {
  description = "ARN of the SNS notifications topic"
  value       = aws_sns_topic.wishlist_alert_item_found.arn
}
