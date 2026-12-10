class TagService {
    constructor(tagRepository) {
        this.tagRepository = tagRepository;
    }

    getTagByName(name) {
        return this.tagRepository.findByNameWithArticles(name);
    }
}

module.exports = TagService;
