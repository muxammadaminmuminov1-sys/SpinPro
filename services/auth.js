const crypto = require("crypto")

function verify(initData, token){
  const urlParams = new URLSearchParams(initData)
  const hash = urlParams.get("hash")
  urlParams.delete("hash")

  const dataCheck = [...urlParams.entries()]
    .sort()
    .map(([k,v])=>`${k}=${v}`)
    .join("\n")

  const secret = crypto
    .createHmac("sha256","WebAppData")
    .update(token)
    .digest()

  const calc = crypto
    .createHmac("sha256", secret)
    .update(dataCheck)
    .digest("hex")

  return calc === hash
}

module.exports = { verify }