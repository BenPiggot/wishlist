resource "aws_apigatewayv2_api" "wishlist" {
  name          = "${var.project_name}-api"
  protocol_type = "HTTP"
}

# Integrations for the wishlist API
resource "aws_apigatewayv2_integration" "createItem" {
  api_id                 = aws_apigatewayv2_api.wishlist.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.createItem.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_integration" "listItems" {
  api_id                 = aws_apigatewayv2_api.wishlist.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.listItems.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_integration" "markFound" {
  api_id                 = aws_apigatewayv2_api.wishlist.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.markFound.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_integration" "handleItemFound" {
  api_id                 = aws_apigatewayv2_api.wishlist.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.handleItemFound.invoke_arn
  payload_format_version = "2.0"
}

# Routes for the wishlist API
resource "aws_apigatewayv2_route" "createItem" {
  api_id    = aws_apigatewayv2_api.wishlist.id
  route_key = "POST /items"
  target    = "integrations/${aws_apigatewayv2_integration.createItem.id}"
}

resource "aws_apigatewayv2_route" "listItems" {
  api_id    = aws_apigatewayv2_api.wishlist.id
  route_key = "GET /items"
  target    = "integrations/${aws_apigatewayv2_integration.listItems.id}"
}

resource "aws_apigatewayv2_route" "markFound" {
  api_id    = aws_apigatewayv2_api.wishlist.id
  route_key = "POST /items/{id}/mark-found"
  target    = "integrations/${aws_apigatewayv2_integration.markFound.id}"
}

resource "aws_apigatewayv2_route" "handleItemFound" {
  api_id    = aws_apigatewayv2_api.wishlist.id
  route_key = "POST /items/{id}/handle-found"
  target    = "integrations/${aws_apigatewayv2_integration.handleItemFound.id}"
}

# Allow API Gateway to invoke the Lambda functions

resource "aws_lambda_permission" "createItem" {
  statement_id  = "AllowApiGatewayUsers"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.createItem.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.wishlist.execution_arn}/*/*/createItem"
}

resource "aws_lambda_permission" "listItems" {
  statement_id  = "AllowApiGatewayUsers"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.listItems.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.wishlist.execution_arn}/*/*/listItems"
}

resource "aws_lambda_permission" "markFound" {
  statement_id  = "AllowApiGatewayUsers"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.markFound.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.wishlist.execution_arn}/*/*/markFound"
}

resource "aws_lambda_permission" "handleItemFound" {
  statement_id  = "AllowApiGatewayUsers"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.handleItemFound.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.wishlist.execution_arn}/*/*/handleItemFound"
}
