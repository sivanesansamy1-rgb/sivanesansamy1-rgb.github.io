const mongoose = require('mongoose');

const projectImageSchema = new mongoose.Schema({
    filename: {
        type: String,
        default: 'project-image.png'
    },
    contentType: {
        type: String,
        default: 'image/png'
    },
    data: {
        type: Buffer,
        required: true
    },
    size: {
        type: Number
    }
}, { timestamps: true });

module.exports = mongoose.model('ProjectImage', projectImageSchema);
