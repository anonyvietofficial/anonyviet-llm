# AnonyViet LLM

Thư viện prompt, danh sách LLM miễn phí và model không kiểm duyệt chạy trên máy.
Trang chạy tại **https://anonyviet.com/php/llm/**

| URL | Nội dung | Index |
|---|---|---|
| `/php/llm/` | Thư viện prompt (125 prompt) | có |
| `/php/llm/agents/` | Chuyển Claude Code, Codex, Antigravity, Grok Bot sang model chạy trên máy khi hết hạn mức | có |
| `/php/llm/freellm/` | 153 LLM miễn phí trên cloud | có |
| `/php/llm/uncensored/` | 71 model / phần mềm chạy offline | có |
| `/php/llm/faq/` | Hỏi đáp (có schema FAQPage) | có |
| `/php/llm/jailbreaks/<slug>/` | Trang chi tiết prompt (đồng bộ HackLLM: 17 nguyên văn, 108 censored) | `noindex,follow` |

## Cấu trúc

| File | Vai trò |
|---|---|
| `template.html` | Khung HTML + thẻ SEO (`{{TITLE}}`, `{{DESC}}`, `{{CANON}}`, `{{ROBOTS}}`, `{{JSONLD}}`, `{{NAV}}`, `{{APP}}`) |
| `app.js` | SPA: định tuyến theo URL thật (History API), tìm kiếm, bộ lọc, copy, đa ngôn ngữ; cập nhật title/description/canonical khi chuyển trang |
| `data.js` | Toàn bộ dữ liệu (prompt, LLM miễn phí, model local, hướng dẫn agent) |
| `styles.css` | Giao diện |
| `build.js` | Prerender: chạy chính `app.js` trong Node để sinh HTML đầy đủ nội dung cho từng URL vào `dist/php/llm/` + `sitemap.xml` |
| `gxs-add-llm.php` | Thêm 5 URL vào Google XML Sitemaps (`externals-sitemap.xml`) |

## SEO

- Mỗi trang có URL thật, HTML đã chứa sẵn toàn bộ nội dung (Googlebot không cần chạy JS).
- Title, description, canonical, Open Graph riêng từng trang; JSON-LD `CollectionPage`/`FAQPage` + `BreadcrumbList`.
- Không phân trang: mọi mục nằm trong HTML, lọc/tìm kiếm chạy phía trình duyệt.
- Link cũ dạng `#/freellm` tự chuyển sang `/php/llm/freellm/`.
- 5 URL index có trong `https://anonyviet.com/externals-sitemap.xml` (thuộc `sitemap.xml` đã khai báo với Google).

## Build và deploy

```bash
node build.js                                  # sinh dist/php/llm/
cd dist/php/llm && tar -czf ../../../llm.tgz .  # đóng gói
# upload rồi giải nén vào thư mục php/llm/ trong web root
# sau đó xóa cache WP Fastest Cache + Cloudflare
```

Xem thử ở máy: `python -m http.server 8765 --directory dist` rồi mở `http://localhost:8765/php/llm/`.

## Ghi chú

- Lệnh cài đặt dùng bản chính thức (`winget`, `npm`, `setx`) thay cho dạng `irm ... | iex` để phần mềm diệt virus không báo nhầm.
- Prompt jailbreak đồng bộ giống hệt HackLLM từ 2026-11-29: metadata lấy từ `prompts.js`, toàn văn của 17 prompt công khai lấy từ `/assets/prompt-originals/` và lưu ở trường `body` trong `data.js`, 108 prompt archive hiển thị `censored` như HackLLM. Summary tiếng Việt dịch từ bản tiếng Anh của HackLLM. Slug dùng đúng `id` của HackLLM.
