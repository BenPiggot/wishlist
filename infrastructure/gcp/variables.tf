variable "gcp_region" {
  description = "GCP deployment region"
  type        = string
  default     = "us-west1"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "dev"
}

variable "project_name" {
  description = "Name of the application"
  type        = string
  default     = "wishlist-ts"
}

variable "gcp_project" {
  description = "GCP project ID"
  type        = string
}

variable "firestore_location" {
  description = "Location for Firestore database"
  type        = string
  default     = "us-west1"
}