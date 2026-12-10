class TagController {
    constructor(tagService) {
        this.tagService = tagService;
    }

    getTagByName = async (req, res) => {
        try {
            const tag = await this.tagService.getTagByName(req.params.name);
            if (!tag) {
                return res.status(404).send('Tag not found');
            }
            return res.status(200).json({ tag });
        } catch (error) {
            return res.status(500).send(error.message);
        }
    };
}

module.exports = TagController;
