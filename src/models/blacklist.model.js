const mongoose = require("mongoose")

const blacklistTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, "token is required to be added in balcklist"]
    }
}, {
    timestamps: true
})

const tokenBlackListModel = mongoose.model("balcklistTokens", blacklistTokenSchema)

module.exports = tokenBlackListModel