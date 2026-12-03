const input = document.getElementById('mkdocs-search-query')
const container = document.getElementById('mkdocs-search-results')

let searcher

function load () {
    searcher ??= Promise.all([
        import('lunr'),
        fetch('/search/search_index.json').then(r => r.json()),
    ]).then(([{ default: lunr }, data]) => {
        lunr.tokenizer.separator = new RegExp(data.config.separator)
        const index = lunr(function () {
            this.ref('location')
            this.field('title', { boost: 10 })
            this.field('text')
            for (const doc of data.docs) {
                // A page and a short section of another page can share a title
                // ("Docker"): prefer the page.
                this.add(doc, { boost: doc.location.includes('#') ? 1 : 2 })
            }
        })
        const docs = new Map(data.docs.map(d => [d.location, d]))

        return query => {
            if (query.length < data.config.min_search_length) {
                return null
            }
            // The index holds stemmed whole words: match the stemmed word, plus an
            // unstemmed prefix so that partially typed words find something too.
            const hits = index.query(q => {
                for (const token of lunr.tokenizer(query)) {
                    q.term(token.toString(), { boost: 10 })
                    q.term(token.toString(), { wildcard: lunr.Query.wildcard.TRAILING, usePipeline: false })
                }
            })
            return hits.slice(0, 20).map(hit => {
                const doc = docs.get(hit.ref)
                const [page] = hit.ref.split('#')
                return {
                    href: '/' + hit.ref,
                    page: page === hit.ref ? null : docs.get(page)?.title,
                    title: doc.title,
                    summary: doc.text.substring(0, 200),
                }
            })
        }
    })
    return searcher
}

function render (results) {
    if (!results) {
        container.replaceChildren()
        return
    }
    if (!results.length) {
        const p = document.createElement('p')
        p.textContent = 'No results found'
        container.replaceChildren(p)
        return
    }
    container.replaceChildren(...results.map(r => {
        const article = document.createElement('article')
        const h3 = document.createElement('h3')
        const a = document.createElement('a')
        a.href = r.href
        if (r.page) {
            const page = document.createElement('span')
            page.className = 'text-muted'
            page.textContent = `${r.page} › `
            a.append(page)
        }
        a.append(r.title)
        const p = document.createElement('p')
        p.textContent = r.summary
        h3.append(a)
        article.append(h3, p)
        return article
    }))
}

if (input) {
    input.addEventListener('focus', load, { once: true })
    input.addEventListener('input', async () => {
        const search = await load()
        render(search(input.value.trim()))
    })
    input.form.addEventListener('submit', e => {
        e.preventDefault()
        container.querySelector('a')?.click()
    })
}
