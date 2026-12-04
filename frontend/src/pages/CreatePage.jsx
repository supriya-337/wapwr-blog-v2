import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCreateBlog } from '../hooks/useBlogs.js'
import { toPayload, validatePost } from '../lib/validate.js'
import { Field } from '../components/Field.jsx'

const emptyForm = {
  title: '',
  author: '',
  excerpt: '',
  content: '',
  tags: '',
  coverImage: '',
}

export function CreatePage() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [created, setCreated] = useState(null)
  const { mutateAsync, isPending, error: submitError } = useCreateBlog()

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validatePost(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    try {
      const result = await mutateAsync(toPayload(values))
      setCreated(result.data)
      setValues(emptyForm)
    } catch (error) {
      setErrors(error.fieldErrors || {})
    }
  }

  return (
    <section className="editor">
      <div className="page-head">
        <p className="kicker">Write</p>
        <h1>Submit a post</h1>
        <p>
          Title, content and author are required. Separate tags with commas. The cover image
          takes a full http or https URL, or a path like /covers/pipeline.svg.
        </p>
      </div>

      {created ? (
        <div className="notice" role="status">
          <strong>Published.</strong>{' '}
          <Link to={`/posts/${created.id}`}>Open “{created.title}”</Link> to read it, or keep
          writing below.
        </div>
      ) : null}

      {submitError && !Object.keys(submitError.fieldErrors || {}).length ? (
        <div className="notice notice--error" role="alert">
          {submitError.message}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        <Field label="Title" htmlFor="title" hint={`${values.title.length}/120`} error={errors.title}>
          <input
            id="title"
            name="title"
            className="input-title"
            value={values.title}
            onChange={handleChange}
            placeholder="What did you ship this week?"
            aria-invalid={Boolean(errors.title)}
          />
        </Field>

        <div className="field-row">
          <Field label="Author" htmlFor="author" error={errors.author}>
            <input
              id="author"
              name="author"
              value={values.author}
              onChange={handleChange}
              placeholder="Your name"
              aria-invalid={Boolean(errors.author)}
            />
          </Field>

          <Field label="Tags" htmlFor="tags" hint="comma separated" error={errors.tags}>
            <input
              id="tags"
              name="tags"
              value={values.tags}
              onChange={handleChange}
              placeholder="docker, express, render"
              aria-invalid={Boolean(errors.tags)}
            />
          </Field>
        </div>

        <Field
          label="Excerpt"
          htmlFor="excerpt"
          hint={`${values.excerpt.length}/220`}
          error={errors.excerpt}
        >
          <input
            id="excerpt"
            name="excerpt"
            value={values.excerpt}
            onChange={handleChange}
            placeholder="One line that sums the post up"
            aria-invalid={Boolean(errors.excerpt)}
          />
        </Field>

        <Field label="Cover image URL" htmlFor="coverImage" hint="optional" error={errors.coverImage}>
          <input
            id="coverImage"
            name="coverImage"
            value={values.coverImage}
            onChange={handleChange}
            placeholder="https://images.example.com/photo.jpg"
            aria-invalid={Boolean(errors.coverImage)}
          />
        </Field>

        <Field
          label="Content"
          htmlFor="content"
          hint={`${values.content.trim().length} characters`}
          error={errors.content}
        >
          <textarea
            id="content"
            name="content"
            rows={8}
            value={values.content}
            onChange={handleChange}
            placeholder="Write the post. Leave a blank line between paragraphs."
            aria-invalid={Boolean(errors.content)}
          />
        </Field>

        <div className="form-actions">
          <button type="submit" className="btn" disabled={isPending}>
            {isPending ? 'Publishing…' : 'Publish post'}
          </button>
          <Link className="link-arrow" to="/">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  )
}
