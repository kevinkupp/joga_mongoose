class AuthorController {
    constructor(authorService) {
        this.authorService = authorService;
    }

    getAllAuthors = async (req, res) => {
        try {
            const authors = await this.authorService.getAllAuthors();
            return res.status(200).json({ authors });
        } catch (error) {
            return res.status(500).send(error.message);
        }
    };

    getAuthorById = async (req, res) => {
        try {
            const author = await this.authorService.getAuthorById(req.params.id);
            if (!author) {
                return res.status(404).send('Author not found');
            }
            return res.status(200).json({ author });
        } catch (error) {
            return res.status(500).send(error.message);
        }
    };
}

module.exports = AuthorController;
