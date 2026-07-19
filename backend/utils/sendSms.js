const https = require("https")

const hasMsg91Config = () => {
    return Boolean(
        process.env.MSG91_AUTH_KEY &&
        process.env.MSG91_TEMPLATE_ID
    )
}

const requestMsg91Otp = (phone, otp) => {
    const query = new URLSearchParams({
        template_id: process.env.MSG91_TEMPLATE_ID,
        mobile: phone,
        authkey: process.env.MSG91_AUTH_KEY,
        otp
    }).toString()

    const options = {
        hostname: "control.msg91.com",
        path: `/api/v5/otp?${query}`,
        method: "GET"
    }

    return new Promise((resolve, reject) => {
        const request = https.request(options, (response) => {
            let responseBody = ""

            response.on("data", (chunk) => {
                responseBody += chunk
            })

            response.on("end", () => {
                if (response.statusCode >= 200 && response.statusCode < 300) {
                    resolve()
                    return
                }

                reject(new Error(`MSG91 OTP failed with status ${response.statusCode}: ${responseBody}`))
            })
        })

        request.on("error", reject)
        request.end()
    })
}

const sendOtpSms = async (phone, otp) => {
    if (!hasMsg91Config()) {
        throw new Error("SMS sender is not configured. Add MSG91_AUTH_KEY and MSG91_TEMPLATE_ID in backend/.env. User mobile numbers come from the form.")
    }

    await requestMsg91Otp(phone, otp)

    return true
}

module.exports = sendOtpSms
