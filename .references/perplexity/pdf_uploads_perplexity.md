# PDF Uploads with Sonar

> Learn how to upload and analyze PDF documents using Sonar models

## Overview

Sonar models support PDF document analysis through file URL uploads. You can ask questions about PDF content, get summaries, extract information, and perform detailed analysis of uploaded documents.

<Note>
  PDF files must be accessible via a public URL.
</Note>

## Supported Features

* **Document Summarization**: Get concise summaries of PDF content
* **Question Answering**: Ask specific questions about the document
* **Content Extraction**: Extract key information, data, and insights
* **Multi-language Support**: Analyze PDFs in various languages
* **Large Document Handling**: Process lengthy documents efficiently

## Basic Usage

### Simple PDF Analysis

<CodeGroup>
  ```bash cURL
  curl -X POST "https://api.perplexity.ai/chat/completions" \
    -H "Authorization: Bearer YOUR_API_KEY" \
    -H "Content-Type: application/json" \
    -d '{
      "messages": [
        {
          "content": [
            {
              "type": "text",
              "text": "Summarize this document"
            },
            {
              "type": "file_url",
              "file_url": {
                "url": "https://example.com/document.pdf"
              }
            }
          ],
          "role": "user"
        }
      ],
      "model": "sonar-pro"
    }'
  ```

  ```python Python
  import requests

  url = "https://api.perplexity.ai/chat/completions"
  headers = {"Authorization": "Bearer YOUR_API_KEY"}

  payload = {
      "messages": [
          {
              "content": [
                  {
                      "type": "text",
                      "text": "Summarize this document"
                  },
                  {
                      "type": "file_url",
                      "file_url": {
                          "url": "https://example.com/document.pdf"
                      }
                  }
              ],
              "role": "user"
          }
      ],
      "model": "sonar-pro"
  }

  response = requests.post(url, headers=headers, json=payload)
  ```

  ```javascript JavaScript
  const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
          'Authorization': 'Bearer YOUR_API_KEY',
          'Content-Type': 'application/json'
      },
      body: JSON.stringify({
          messages: [
              {
                  content: [
                      {
                          type: 'text',
                          text: 'Summarize this document'
                      },
                      {
                          type: 'file_url',
                          file_url: {
                              url: 'https://example.com/document.pdf'
                          }
                      }
                  ],
                  role: 'user'
              }
          ],
          model: 'sonar-pro'
      })
  });
  ```

  ```go Go
  package main

  import (
      "bytes"
      "encoding/json"
      "fmt"
      "net/http"
  )

  func main() {
      url := "https://api.perplexity.ai/chat/completions"
      
      payload := map[string]interface{}{
          "messages": []map[string]interface{}{
              {
                  "content": []map[string]interface{}{
                      {
                          "type": "text",
                          "text": "Summarize this document",
                      },
                      {
                          "type": "file_url",
                          "file_url": map[string]string{
                              "url": "https://example.com/document.pdf",
                          },
                      },
                  },
                  "role": "user",
              },
          },
          "model": "sonar-pro",
      }
      
      jsonData, _ := json.Marshal(payload)
      req, _ := http.NewRequest("POST", url, bytes.NewBuffer(jsonData))
      req.Header.Set("Authorization", "Bearer YOUR_API_KEY")
      req.Header.Set("Content-Type", "application/json")
      
      client := &http.Client{}
      resp, _ := client.Do(req)
  }
  ```
</CodeGroup>

### Advanced Analysis with Web Search

<CodeGroup>
  ```bash cURL
  curl -X POST "https://api.perplexity.ai/chat/completions" \
    -H "Authorization: Bearer YOUR_API_KEY" \
    -H "Content-Type: application/json" \
    -d '{
      "messages": [
        {
          "content": [
            {
              "type": "text",
              "text": "What are the key findings in this research paper? Provide additional context from recent studies."
            },
            {
              "type": "file_url",
              "file_url": {
                "url": "https://example.com/research-paper.pdf"
              }
            }
          ],
          "role": "user"
        }
      ],
      "model": "sonar-pro",
      "web_search_options": {"search_type": "pro"}
    }'
  ```

  ```python Python
  payload = {
      "messages": [
          {
              "content": [
                  {
                      "type": "text",
                      "text": "What are the key findings in this research paper? Provide additional context from recent studies."
                  },
                  {
                      "type": "file_url",
                      "file_url": {
                          "url": "https://example.com/research-paper.pdf"
                      }
                  }
              ],
              "role": "user"
          }
      ],
      "model": "sonar-pro",
  }
  ```

  ```javascript JavaScript
  const payload = {
      messages: [
          {
              content: [
                  {
                      type: 'text',
                      text: 'What are the key findings in this research paper? Provide additional context from recent studies.'
                  },
                  {
                      type: 'file_url',
                      file_url: {
                          url: 'https://example.com/research-paper.pdf'
                      }
                  }
              ],
              role: 'user'
          }
      ],
      model: 'sonar-pro',
      web_search_options: { search_type: 'pro' }
  };
  ```
</CodeGroup>

## File Requirements

<CardGroup cols={2}>
  <Card title="Format Support" icon="check">
    * PDF files (.pdf extension)
    * Text-based PDFs (not scanned images)
    * Password-protected PDFs (if publicly accessible)
  </Card>

  <Card title="Size Limits" icon="scale-balanced">
    * Recommended: Under 50MB
    * Maximum processing time: 60 seconds
    * Large files may take longer to analyze
  </Card>
</CardGroup>

## Common Use Cases

### Academic Research

```python
question = "What methodology was used in this study and what were the main conclusions?"
```

### Legal Documents

```python
question = "Extract the key terms and conditions from this contract"
```

### Financial Reports

```python
question = "What are the revenue trends and key financial metrics mentioned?"
```

### Technical Documentation

```python
question = "Explain the implementation details and provide a step-by-step guide"
```

## Best Practices

<AccordionGroup>
  <Accordion title="Optimize Your Questions">
    * Be specific about what information you need
    * Ask one focused question per request for best results
    * Use follow-up questions to dive deeper into specific sections
  </Accordion>

  <Accordion title="Prepare Your PDFs">
    * Ensure PDFs are text-based, not scanned images
    * Use publicly accessible URLs (Google Drive, Dropbox, etc.)
    * Verify the URL returns the PDF directly, not a preview page
  </Accordion>

  <Accordion title="Handle Large Documents">
    * Break down complex questions into smaller parts
    * Consider processing large documents in sections
    * Use streaming for real-time responses on lengthy analyses
  </Accordion>
</AccordionGroup>

## Error Handling

### Common Issues

| Error                | Cause                   | Solution                                  |
| -------------------- | ----------------------- | ----------------------------------------- |
| `Invalid URL`        | URL not accessible      | Verify URL returns PDF directly           |
| `File too large`     | PDF exceeds size limits | Compress or split the document            |
| `Processing timeout` | Document too complex    | Simplify question or use smaller sections |

### Example Error Handling

<CodeGroup>
  ```bash cURL
  # Basic error handling with curl
  response=$(curl -s -w "\n%{http_code}" -X POST "https://api.perplexity.ai/chat/completions" \
    -H "Authorization: Bearer YOUR_API_KEY" \
    -H "Content-Type: application/json" \
    -d '{
      "messages": [{"content": [{"type": "text", "text": "Analyze this PDF"}], "role": "user"}],
      "model": "sonar-pro"
    }')

  http_code=$(echo "$response" | tail -n1)
  content=$(echo "$response" | head -n -1)

  if [ "$http_code" -eq 200 ]; then
      echo "Success: $content"
  else
      echo "Error $http_code: $content"
  fi
  ```

  ```python Python
  try:
      response = requests.post(url, headers=headers, json=payload)
      
      if response.status_code == 200:
          result = response.json()
          print(result["choices"][0]["message"]["content"])
      else:
          print(f"Error {response.status_code}: {response.text}")
          
  except requests.exceptions.RequestException as e:
      print(f"Request failed: {e}")
  ```

  ```javascript JavaScript
  try {
      const response = await fetch(url, {
          method: 'POST',
          headers: headers,
          body: JSON.stringify(payload)
      });
      
      if (response.ok) {
          const result = await response.json();
          console.log(result.choices[0].message.content);
      } else {
          console.error(`Error ${response.status}: ${await response.text()}`);
      }
  } catch (error) {
      console.error('Request failed:', error);
  }
  ```
</CodeGroup>

## Integration Examples

<CodeGroup>
  ```bash cURL
  # Function to analyze PDF (as a shell function)
  analyze_pdf() {
      local pdf_url=$1
      local question=$2
      
      curl -X POST "https://api.perplexity.ai/chat/completions" \
        -H "Authorization: Bearer YOUR_API_KEY" \
        -H "Content-Type: application/json" \
        -d "{
          \"messages\": [{
            \"content\": [
              {\"type\": \"text\", \"text\": \"$question\"},
              {\"type\": \"file_url\", \"file_url\": {\"url\": \"$pdf_url\"}}
            ],
            \"role\": \"user\"
          }],
          \"model\": \"sonar-pro\"
        }"
  }

  # Usage
  analyze_pdf "https://example.com/report.pdf" "What are the main recommendations?"
  ```

  ```python Python
  import requests
  import json

  def analyze_pdf(pdf_url, question):
      """Analyze a PDF with a specific question"""
      url = "https://api.perplexity.ai/chat/completions"
      headers = {"Authorization": "Bearer YOUR_API_KEY"}
      
      payload = {
          "messages": [{
              "content": [
                  {"type": "text", "text": question},
                  {"type": "file_url", "file_url": {"url": pdf_url}}
              ],
              "role": "user"
          }],
          "model": "sonar-pro"
      }
      
      response = requests.post(url, headers=headers, json=payload)
      return response.json()

  # Usage
  result = analyze_pdf(
      "https://example.com/report.pdf",
      "What are the main recommendations?"
  )
  ```

  ```javascript JavaScript
  const analyzePDF = async (pdfUrl, question) => {
      const response = await fetch('https://api.perplexity.ai/chat/completions', {
          method: 'POST',
          headers: {
              'Authorization': 'Bearer YOUR_API_KEY',
              'Content-Type': 'application/json'
          },
          body: JSON.stringify({
              messages: [{
                  content: [
                      { type: 'text', text: question },
                      { type: 'file_url', file_url: { url: pdfUrl } }
                  ],
                  role: 'user'
              }],
              model: 'sonar-pro'
          })
      });
      
      return await response.json();
  };

  // Usage
  const result = await analyzePDF(
      'https://example.com/report.pdf',
      'What are the main recommendations?'
  );
  ```

  ```go Go
  package main

  import (
      "bytes"
      "encoding/json"
      "fmt"
      "net/http"
  )

  func analyzePDF(pdfURL, question string) (*http.Response, error) {
      url := "https://api.perplexity.ai/chat/completions"
      
      payload := map[string]interface{}{
          "messages": []map[string]interface{}{
              {
                  "content": []map[string]interface{}{
                      {
                          "type": "text",
                          "text": question,
                      },
                      {
                          "type": "file_url",
                          "file_url": map[string]string{
                              "url": pdfURL,
                          },
                      },
                  },
                  "role": "user",
              },
          },
          "model": "sonar-pro",
      }
      
      jsonData, _ := json.Marshal(payload)
      req, _ := http.NewRequest("POST", url, bytes.NewBuffer(jsonData))
      req.Header.Set("Authorization", "Bearer YOUR_API_KEY")
      req.Header.Set("Content-Type", "application/json")
      
      client := &http.Client{}
      return client.Do(req)
  }

  // Usage
  func main() {
      resp, err := analyzePDF(
          "https://example.com/report.pdf",
          "What are the main recommendations?",
      )
      if err != nil {
          fmt.Printf("Error: %v\n", err)
      }
      defer resp.Body.Close()
  }
  ```

  ```php PHP
  <?php
  function analyzePDF($pdfUrl, $question) {
      $url = 'https://api.perplexity.ai/chat/completions';
      
      $payload = [
          'messages' => [
              [
                  'content' => [
                      ['type' => 'text', 'text' => $question],
                      ['type' => 'file_url', 'file_url' => ['url' => $pdfUrl]]
                  ],
                  'role' => 'user'
              ]
          ],
          'model' => 'sonar-pro'
      ];
      
      $ch = curl_init();
      curl_setopt($ch, CURLOPT_URL, $url);
      curl_setopt($ch, CURLOPT_POST, true);
      curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
      curl_setopt($ch, CURLOPT_HTTPHEADER, [
          'Authorization: Bearer YOUR_API_KEY',
          'Content-Type: application/json'
      ]);
      curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
      
      $response = curl_exec($ch);
      curl_close($ch);
      
      return json_decode($response, true);
  }

  // Usage
  $result = analyzePDF(
      'https://example.com/report.pdf',
      'What are the main recommendations?'
  );
  ?>
  ```
</CodeGroup>

## Pricing

PDF analysis follows standard Sonar pricing based on:

* Input tokens (document content + question)
* Output tokens (AI response)
* Web search usage (if enabled)

<Tip>
  Large PDFs consume more input tokens. Consider the document size when estimating costs.
</Tip>
