'use client'

import { useState } from 'react'

export default function Home() {
  const [idea, setIdea] = useState('')
  const [loading, setLoading] = useState(false)
  const [content, setContent] = useState(null)

  const generateContent = async () => {
    if (!idea.trim()) return

    setLoading(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea })
      })
      const data = await response.json()
      setContent(data)
    } catch (error) {
      alert('Error generating content')
    }
    setLoading(false)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '12px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '10px',
          color: '#333',
          textAlign: 'center'
        }}>
          YouTube Content Creator
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '40px',
          fontSize: '1.1rem'
        }}>
          Transform your ideas into ready-to-use YouTube content
        </p>

        <div style={{ marginBottom: '30px' }}>
          <label style={{
            display: 'block',
            marginBottom: '10px',
            fontWeight: 'bold',
            color: '#333'
          }}>
            Enter Your Content Idea:
          </label>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="E.g., How to make money with AI in 2024"
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '15px',
              fontSize: '16px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              resize: 'vertical',
              fontFamily: 'inherit'
            }}
          />
        </div>

        <button
          onClick={generateContent}
          disabled={loading || !idea.trim()}
          style={{
            width: '100%',
            padding: '15px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: 'white',
            background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '8px',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => {
            if (!loading && idea.trim()) e.target.style.transform = 'scale(1.02)'
          }}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          {loading ? 'Generating...' : 'Generate Content'}
        </button>

        {content && (
          <div style={{ marginTop: '40px' }}>
            <ContentSection
              title="SHORTS CONTENT"
              data={content.shorts}
              onCopy={copyToClipboard}
            />
            <ContentSection
              title="LONG VIDEO CONTENT"
              data={content.long}
              onCopy={copyToClipboard}
            />
          </div>
        )}
      </div>
    </div>
  )
}

function ContentSection({ title, data, onCopy }) {
  return (
    <div style={{
      marginBottom: '40px',
      padding: '30px',
      background: '#f8f9fa',
      borderRadius: '8px',
      border: '2px solid #e9ecef'
    }}>
      <h2 style={{
        fontSize: '1.8rem',
        marginBottom: '25px',
        color: '#764ba2',
        borderBottom: '3px solid #764ba2',
        paddingBottom: '10px'
      }}>
        {title}
      </h2>

      <ContentBlock label="Idea" content={data.idea} onCopy={onCopy} />
      <ContentBlock label="Script" content={data.script} onCopy={onCopy} multiline />
      <ContentBlock label="Title" content={data.title} onCopy={onCopy} />
      <ContentBlock label="Description" content={data.description} onCopy={onCopy} multiline />
      <ContentBlock label="Tags" content={data.tags} onCopy={onCopy} />
    </div>
  )
}

function ContentBlock({ label, content, onCopy, multiline }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8px'
      }}>
        <label style={{
          fontWeight: 'bold',
          color: '#333',
          fontSize: '1.1rem'
        }}>
          {label}:
        </label>
        <button
          onClick={() => onCopy(content)}
          style={{
            padding: '5px 15px',
            fontSize: '14px',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Copy
        </button>
      </div>
      <div style={{
        padding: '15px',
        background: 'white',
        border: '1px solid #dee2e6',
        borderRadius: '6px',
        whiteSpace: multiline ? 'pre-wrap' : 'normal',
        lineHeight: '1.6',
        fontSize: '15px',
        color: '#495057'
      }}>
        {content}
      </div>
    </div>
  )
}
