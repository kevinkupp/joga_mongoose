const Tag = require('../models/Tag')

const tags = [
    {name: 'yogapractice'},
    {name: 'yogainspiration'},
    {name: 'wellness'},
    {name: 'nature'},
    {name: 'spiritual'},
    {name: 'sport'},
    {name: 'yogateacher'}
]

module.exports = {
    async run() {
        for (const tag of tags) {
            await Tag.updateOne(
                { name: tag.name },
                { $setOnInsert: tag },
                { upsert: true }
            )
        }
    }
}