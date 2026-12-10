const Article = require('../models/Article')
const Tag = require('../models/Tag')

module.exports = {
    async run() {
        const tags = await Tag.find({
            name: {
                $in: [
                    'yogapractice',
                    'wellness',
                    'sport'
                ]
            }
        })

        await Article.updateOne(
            { slug: 'introduction-to-ashtanga' },
            {
                $addToSet: {
                    tags: {
                        $each: tags.map(tag => tag._id)
                    }
                }
            }
        )
    }
}