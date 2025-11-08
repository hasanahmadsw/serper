# 🌐 Web Scraper

A modern, professional web scraping application built with Next.js that allows you to extract content, links, and images from websites. Supports both single URL scraping and bulk crawling with a beautiful, intuitive interface.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![React](https://img.shields.io/badge/React-19.2-61dafb?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=flat-square&logo=tailwind-css)

## ✨ Features

### Single URL Scraping
- **Quick Scraping**: Enter a single URL and extract data instantly
- **Comprehensive Data Extraction**:
  - Page title and meta description
  - Main content text
  - All links (with absolute URLs)
  - All images (with absolute URLs)
- **Real-time Validation**: URL format validation with automatic protocol detection
- **Error Handling**: User-friendly error messages for common issues (403, 404, 429, CORS)

### Bulk Crawling
- **Multi-URL Processing**: Process up to 50 URLs simultaneously
- **Concurrent Processing**: Intelligent concurrency control (3 URLs at a time)
- **Individual Error Handling**: Failed URLs don't stop the entire batch
- **Expandable Results**: View detailed data for each URL with expand/collapse
- **Progress Tracking**: Real-time success/failure counts
- **URL Counter**: Live count of URLs as you type

### User Experience
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Form Validation**: Powered by React Hook Form and Zod
- **Toast Notifications**: Real-time feedback with Sonner
- **Loading States**: Skeleton loaders during scraping operations
- **Example URLs**: Quick access to scraper-friendly test sites

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Form Management**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Web Scraping**: [Cheerio](https://cheerio.js.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

## 📋 Prerequisites

- **Node.js** 18.17 or later
- **pnpm** (recommended) or npm/yarn

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/serper.git
   cd serper
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3004](http://localhost:3004)

### Building for Production

```bash
pnpm build
pnpm start
```

## 📖 Usage Guide

### Single URL Scraping

1. Select **"Single URL"** mode (default)
2. Enter a URL in the input field (protocol is optional - defaults to HTTPS)
3. Click **"Scrape"** or press Enter
4. View the extracted data:
   - Page title and URL
   - Meta description
   - Content preview (scrollable)
   - Links list
   - Images grid
5. Click **"Copy JSON"** to copy all data as JSON

### Bulk Crawling

1. Select **"Bulk Crawl"** mode
2. Paste multiple URLs in the textarea (one per line)
   ```
   https://example.com
   https://another-site.com
   https://third-site.org
   ```
3. Watch the URL counter update in real-time
4. Click **"Start Bulk Crawl"**
5. View results:
   - Summary card with success/failure counts
   - Expandable cards for each URL
   - Click the chevron icon to expand and view full data
   - Error messages shown for failed URLs

### Example URLs

Click any example button to quickly populate the form with scraper-friendly test URLs:
- Wikipedia
- Hacker News
- Node.js Documentation
- Project Gutenberg
- HTTPBin

## 📁 Project Structure

```
serper/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main page component
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   └── ...
│   ├── url-form.tsx        # URL input form (single & bulk)
│   ├── scraped-data-display.tsx  # Single result display
│   └── bulk-results-display.tsx  # Bulk results display
├── lib/                    # Utility functions
│   ├── actions.ts         # Server actions (scraping logic)
│   ├── scraper.ts         # Core scraping engine
│   └── utils.ts          # Utility functions
└── public/                # Static assets
```

## 🔧 Configuration

### Concurrency Limit

The bulk crawler processes URLs in batches. To adjust the concurrency limit, edit `lib/actions.ts`:

```typescript
const concurrencyLimit = 3; // Change this value
```

### Maximum URLs

The maximum number of URLs per bulk crawl is set to 50. To change this, edit `components/url-form.tsx`:

```typescript
if (urlLines.length > 50) { // Change this value
```

### Content Limits

Content extraction limits are defined in `lib/scraper.ts`:
- Content: 5000 characters
- Links: 20 unique links
- Images: 10 unique images

## 🎨 Features in Detail

### Error Handling

The scraper handles various error scenarios gracefully:

- **429 Too Many Requests**: Automatic retry with exponential backoff
- **403 Forbidden**: Clear error message suggesting alternative sites
- **404 Not Found**: Validation message to check URL correctness
- **CORS Errors**: Informative message about browser limitations
- **Network Errors**: Retry logic with exponential backoff

### Data Extraction

- **Content**: Extracts main content from semantic HTML elements (`<main>`, `<article>`, `#content`, etc.)
- **Links**: Converts relative URLs to absolute URLs
- **Images**: Handles both relative and absolute image sources
- **Deduplication**: Removes duplicate links and images

### Performance

- **Concurrent Processing**: Bulk crawls process multiple URLs simultaneously
- **Efficient Parsing**: Uses Cheerio for fast HTML parsing
- **Optimized Rendering**: React Server Components for better performance

## 🧪 Development

### Code Quality

```bash
# Run linter
pnpm lint
```

### TypeScript

The project is fully typed with TypeScript. Type definitions are available for:
- Scraped data structures
- Form validation schemas
- API responses
- Component props

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Cheerio](https://cheerio.js.org/) - Fast HTML parsing
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework

## 📞 Support

For issues, questions, or suggestions, please [open an issue](https://github.com/yourusername/serper/issues) on the repository.

## ⭐ Star History

If you find this project useful, please consider giving it a star ⭐!

---

**Built with ❤️ using Next.js and TypeScript**
