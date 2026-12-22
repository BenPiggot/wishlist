resource "aws_lambda_function" "createItem" {
  function_name = "createItem"
  role          = aws_iam_role.lambda_role.arn

  runtime = "nodejs24.x"
  handler = "handler.handler"

  filename = "${path.module}/dist/aws/createItem.zip"
}

resource "aws_lambda_function" "listItems" {
  function_name = "listItems"
  role          = aws_iam_role.lambda_role.arn

  runtime = "nodejs24.x"
  handler = "handler.handler"

  filename = "${path.module}/dist/aws/listItems.zip"
}

resource "aws_lambda_function" "markFound" {
    function_name = "markFound"
    role          = aws_iam_role.lambda_role.arn

    runtime = "nodejs24.x"
    handler = "handler.handler"

    filename = "${path.module}/dist/aws/markFound.zip"
}

resource "aws_lambda_function" "handleItemFound" {
    function_name = "handleItemFound"
    role          = aws_iam_role.lambda_role.arn

    runtime = "nodejs24.x"
    handler = "handler.handler"

    filename = "${path.module}/dist/aws/handleItemFound.zip"
}