data "archive_file" "create_item" {
  type        = "zip"
  source_dir  = "${path.module}/../../dist/aws/createItem"
  output_path = "${path.module}/../../dist/aws/createItem.zip"
}

data "archive_file" "list_items" {
  type        = "zip"
  source_dir  = "${path.module}/../../dist/aws/listItems"
  output_path = "${path.module}/../../dist/aws/listItems.zip"
}
data "archive_file" "mark_found" {
  type        = "zip"
  source_dir  = "${path.module}/../../dist/aws/markFound"
  output_path = "${path.module}/../../dist/aws/markFound.zip"
}

data "archive_file" "on_item_found" {
  type        = "zip"
  source_dir  = "${path.module}/../../dist/aws/onItemFound"
  output_path = "${path.module}/../../dist/aws/onItemFound.zip"
}


resource "aws_lambda_function" "createItem" {
  function_name = "${var.project_name}-create-item"
  role          = aws_iam_role.lambda_role.arn

  runtime       = "nodejs24.x"
  handler       = "index.handler"
  architectures = ["arm64"] # optional: a bit cheaper, runs fine for this

  filename         = data.archive_file.create_item.output_path
  source_code_hash = data.archive_file.create_item.output_base64sha256
  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.items.name
    }
  }
}

resource "aws_lambda_function" "listItems" {
  function_name = "${var.project_name}-list-items"
  role          = aws_iam_role.lambda_role.arn

  runtime       = "nodejs24.x"
  handler       = "index.handler"
  architectures = ["arm64"] # optional: a bit cheaper, runs fine for this

  filename         = data.archive_file.list_items.output_path
  source_code_hash = data.archive_file.list_items.output_base64sha256
  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.items.name
    }
  }
}

resource "aws_lambda_function" "markFound" {
  function_name = "${var.project_name}-mark-found"
  role          = aws_iam_role.lambda_role.arn

  runtime       = "nodejs24.x"
  handler       = "index.handler"
  architectures = ["arm64"] # optional: a bit cheaper, runs fine for this

  filename         = data.archive_file.mark_found.output_path
  source_code_hash = data.archive_file.mark_found.output_base64sha256
  environment {
    variables = {
      TABLE_NAME    = aws_dynamodb_table.items.name
      SNS_TOPIC_ARN = aws_sns_topic.wishlist_alert_item_found.arn
    }
  }
}

resource "aws_lambda_function" "onItemFound" {
  function_name = "${var.project_name}-on-item-found"
  role          = aws_iam_role.lambda_role.arn

  runtime       = "nodejs24.x"
  handler       = "index.handler"
  architectures = ["arm64"] # optional: a bit cheaper, runs fine for this

  filename         = data.archive_file.on_item_found.output_path
  source_code_hash = data.archive_file.on_item_found.output_base64sha256

}