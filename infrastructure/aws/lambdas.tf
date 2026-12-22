resource "aws_lambda_function" "createItem" {
  function_name = "createItem"
  role          = aws_iam_role.lambda_role.arn

  runtime = "nodejs24.x"
  handler = "handler.handler"

  filename = "${path.module}/dist/aws/createItem.zip"
  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.items.name
    }
  }
}

resource "aws_lambda_function" "listItems" {
  function_name = "listItems"
  role          = aws_iam_role.lambda_role.arn

  runtime = "nodejs24.x"
  handler = "handler.handler"

  filename = "${path.module}/dist/aws/listItems.zip"
  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.items.name
    }
  }
}

resource "aws_lambda_function" "markFound" {
  function_name = "markFound"
  role          = aws_iam_role.lambda_role.arn

  runtime = "nodejs24.x"
  handler = "handler.handler"

  filename = "${path.module}/dist/aws/markFound.zip"
  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.items.name
    }
  }
}

resource "aws_lambda_function" "handleItemFound" {
  function_name = "handleItemFound"
  role          = aws_iam_role.lambda_role.arn

  runtime = "nodejs24.x"
  handler = "handler.handler"

  filename = "${path.module}/dist/aws/handleItemFound.zip"

  environment {
    variables = {
      SNS_TOPIC_ARN = aws_sns_topic.wishlist_alert_item_found.arn
      TABLE_NAME    = aws_dynamodb_table.items.name
    }
  }
}