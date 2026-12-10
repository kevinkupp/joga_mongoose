const express = require('express');

class TagRouter {
    constructor(tagController) {
        this.router = express.Router();
        this.router.get('/:name', tagController.getTagByName);
    }

    getRouter() {
        return this.router;
    }
}

module.exports = TagRouter;
