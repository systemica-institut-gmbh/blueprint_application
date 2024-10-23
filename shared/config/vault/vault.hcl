storage "raft" {
  path    = "./vault/file"
  node_id = "node1"
}

listener "tcp" {
  address     = "0.0.0.0:8200"
  tls_disable = "true"
}

api_addr = "http://localhost:8200"
cluster_addr = "http://localhost:8201"
ui = true
