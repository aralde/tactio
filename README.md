<div align="center">

![Tactio Banner](https://capsule-render.vercel.app/api?type=waving&color=0:8a2be2,100:4b0082&height=200&section=header&text=Tactio&fontSize=80&fontColor=ffffff)

<img src="assets/tactio-logo-wt.png" width="120" height="auto" alt="Tactio Logo" />

# Tactio

**Copy. Transform. Paste. 🚀**
<br>
*Your AI-driven, invisible productivity companion.*

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-green.svg)](https://nodejs.org/)
[![Electron](https://img.shields.io/badge/Electron-Latest-black.svg?logo=electron)](https://www.electronjs.org/)

</div>

---

## 🎯 The Mission: Universal AI Utility, Native & Immediate

**Tactio** is a powerful productivity utility designed to bring multiple LLMs directly into your workflow. While it excels at leveraging **Free Tiers** (Google Gemini, Groq, OpenRouter) to provide high-end AI capabilities at zero cost, its true power lies in its **context-free interaction**. 

Forget about switching tabs or copy-pasting into chat interfaces. With a single keystroke, you can apply complex transformations to any text on your screen and get the result injected back instantly.

<div align="center">
  <img src="assets/Tactio_7VBFgIL9V6.gif" width="600" alt="Tactio Demo" style="border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.3);" />
  <br>
  <i>See Tactio in action: Copy text, trigger with Ctrl+Shift+G, select an AI action, and watch it paste!</i>
</div>

---

## 📸 Visual Walkthrough

### 🚀 Powerful & Flexible UI
Our sleek, dark-themed interface is designed for speed and clarity.

| Core Features | Customization |
| :--- | :--- |
| ![Settings](assets/Tactio_6zE5Tf6EWF.png) <br> **Smart Settings**: Choose your favorite LLM (Gemini, OpenRouter, Groq, OpenAI), manage your API keys securely, and set up your preferred output directories. | ![Manage Prompts](assets/Tactio_vBG0rbV54r.png) <br> **Action Catalog**: Browse and manage your library of AI transformations. Add new ones or refine existing prompts to fit your workflow. |
| ![Custom Prompt](assets/Tactio_X1j1bHAwza.png) <br> **On-the-fly Magic**: Need a quick, one-off transformation? Use the Custom Prompt tool to talk to the AI without creating a permanent action. | ![File Output](assets/explorer_EFRskGdeD6.png) <br> **Knowledge Base Ready**: Automatically save your AI results as clean, formatted Markdown files—perfect for Obsidian, Notion, or your project docs. |

### 🌐 ecosystem Integration
Tactio doesn't just live in your tray; it connects to the wider prompt ecosystem.

<div align="center">
  <img src="assets/chrome_bwgscxf6f0.png" width="700" alt="Pure Prompts Integration" style="border-radius: 8px; border: 1px solid #333;" />
  <br>
  <b>One-Click Install from Pure Prompts</b>: Browse high-quality, community-tested prompts on <a href="https://pureprompts.vercel.app/">purePrompts</a> and install them directly into Tactio with a single click.
</div>

---

## 🔗 Seamless purePrompts Integration

Tactio integrates natively with [purePrompts.vercel.app](https://pureprompts.vercel.app/). Browse our curated catalog of high-quality, community-tested prompts and **install them directly into your Tactio app with a single click**. No manual copying across apps—your new superpower is immediately available from the hotkey menu!

---

## 🔥 Best Use Cases

Unlock your full potential with these powerful built-in transformations:

### 💻 For Developers (Code)

* **🐛 Bug Detection**: Instantly review code snippets for logical errors, edge cases, and performance bottlenecks.
* **♻️ Safe Refactoring**: Rewrite code to improve readability and structure while maintaining the exact same functionality.
* **📖 Step-by-Step Explanation**: Demystify complex code blocks line-by-line using accessible language.
* **⚡ Performance Optimization**: Identify bottlenecks (time/memory complexity) and get a highly optimized version.

### 📝 For Writers & Content (Text)

* **✂️ Professional Rewrite**: Transform raw thoughts into clear, direct, and professional text, eliminating jargon and errors.
* **🌍 Contextual Translation**: Translate text accurately while preserving technical terms and tone.
* **📌 Ultra-short TL;DR**: Generate a 2-sentence summary that captures the absolute core idea of a long text.
* **📋 Text to Checklist**: Turn unstructured emails or meeting notes into actionable checklist items.

### ✉️ For Communication (Emails & Messages)

* **🚀 Fast Replies**: Generate brief, professional email responses including next steps and clear answers.
* **🕊️ Tone Softener**: Make collaborative feedback sound constructive rather than aggressive.
* **🧵 Thread Summarization**: Condense long conversation threads into a 10-line summary of "who said what" and "what's pending".

### 📚 For Documentation & Architecture

* **📄 Generate Tech Docs**: Turn logic/code into Markdown docs with params, outputs, and examples.
* **🎯 Decisions & Risks Extractor**: Pull out key decisions, identified risks, and open questions from meeting notes.
* **⚙️ Snippet Creator**: Convert raw text into a reusable template with `[PLACEHOLDERS]`.

---

## 🚀 Key Features

* **⌨️ Global Hotkey**: Trigger the app instantly from anywhere (`Ctrl+Shift+G` / `Cmd+Shift+G`).
* **🧠 Context-Aware**: Reads your current clipboard content automatically.
* **🖱️ Floating UI**: Appears right next to your mouse cursor for zero context switching.
* **🌐 Multi-Provider Support**: Choose between Google Gemini, OpenRouter, OpenAI, and Groq.
* **⏳ History & Eras**: Track transformations and create versions (eras) of an item by chaining prompts.
* **One-Click Apply**: Automatically injects the transformed text back into your active application!
* **No Context Switching**: Trigger, select, and receive—all without leaving your current app.
* **📁 Folder Agent**: Right-click a folder, or a few selected files, to ask about them or have them sorted, renamed or converted. You approve every change and can undo it.

---

## 📁 Folder Agent

Tactio can hand a folder to a command-line agent you already use. The agent looks at the files and proposes changes. Nothing is touched until you approve them.

### Setup

1. **Install and sign in to one agent CLI**:
   * **Claude Code** (`claude`): run `claude` once in a terminal and use `/login`.
   * **OpenCode** (`opencode`): run `opencode auth login`.
   * **Antigravity CLI** (`agy`): run `agy` once and sign in.
2. **Choose the agent**: in the tray menu under **Agent: …**, or in **Settings** under **Folder agent runs on**. Settings also lets you set the program's path (it is detected automatically otherwise) and, for OpenCode and agy, a model.
3. **Turn on the folder menu**: in **Settings**, check **Add Tactio to the folder and file right-click menu**. Explorer then shows **Ask the agent to…** when you right-click a folder or the empty space inside one, and **Ask the agent about these files…** when you right-click selected files. You can also open the agent window from the tray with **Ask the agent…**.

### Ask, Plan, Run, Undo

* **Selected files**: the file menu opens the agent on their folder with **N files selected** above the request box. The agent is told to touch only those files, and only they are listed in its inventory. Files picked in one go become one task, even when Explorer starts Tactio once per file. Such a task has no weekly repeat.
* **Ask**: type a question or a request, e.g. *"Which files are duplicates?"* or *"Turn the invoices into a CSV"*, and press **Ask** (`Ctrl+Enter`). While the agent is still reading the folder, **Stop** ends its run and cancels the task.
* **Questions and answers**: if the agent needs details, it asks a few multiple-choice questions first. You can also let it decide. A question that needs no changes gets an answer in Markdown, which you can copy, save or follow up on.
* **Plan**: a request that changes files returns a plan with the full list of file changes. Ask for adjustments until it looks right, or cancel the task.
* **Run**: only after you press **Run** does the agent apply the approved changes.
* **Undo**: a finished task has an **Undo** button that puts the folder back how it was. Before a file is edited or deleted, its original is copied to `.tactio-trash/<task-id>/` inside the folder, and deletes are moved there instead of being removed.

You can follow running and past tasks from the tray under **Agent tasks**. A notification tells you when a plan, an answer or a question is ready, and when a task is done or fails.

### Weekly repeats

After a task is done or answered, press **Repeat weekly** to run the same request on that folder every 7 days. A repeat starts a normal task that proposes and waits for your approval like any other. Repeats that came due while Tactio was closed start shortly after launch. To stop one, press **Repeats weekly · stop**, or pick it under **Repeating weekly** in the tray.

### Optional conversion tools

Agents have no shell access. For conversions they can't do with their file tools, a plan can ask Tactio to run one of these programs itself, after you approve it. Tactio only offers the ones installed on your `PATH`:

* **`magick`** (ImageMagick): images, e.g. HEIC to JPG.
* **`qpdf`**: PDFs (merge, split, rotate).
* **`pandoc`**: documents, e.g. Markdown to DOCX.
* **`ffmpeg`**: audio and video.

Outputs must stay inside the folder, existing files are never overwritten, and an undo moves the outputs to the trash folder.

### Command line

The folder menu runs Tactio with these flags, and you can use them in your own shortcuts or scripts:

```bash
Tactio.exe --agent "C:\path\to\folder"                                  # open the agent window on a folder
Tactio.exe --agent "C:\path\to\folder" --request "Sort photos by year"  # start a task right away
Tactio.exe --agent-file "C:\path\to\folder\a.heic"                       # open it on a file; launches within a moment are merged
```

---

## 🧠 Technical Architecture & LLM Integration

Tactio is built with security and performance in mind:

*   **Provider Agnostic**: Integrates natively with the **Google Generative AI SDK** for Gemini and uses optimized API calls for **OpenRouter**, **Groq**, and **OpenAI**.
*   **Secure Key Management**: API keys are stored locally and encrypted using Electron's `safeStorage` API. They are never sent to third-party servers (other than the LLM provider itself).
*   **IPC Communication**: Uses an asynchronous Inter-Process Communication (IPC) bridge between the Node.js backend (Main) and the UI (Renderer) for a lag-free experience.
*   **Native Control**: Leverages `robotjs` for low-level keyboard simulation, enabling the "Copy-Transform-Paste" loop across any application.

---

## 📦 Download & Install

### Windows (Recommended)

The easiest way to get started is to download the latest version from our **[Releases page](https://github.com/aralde/tactio/releases)**.

*   **[Tactio-Setup.exe](https://github.com/aralde/tactio/releases)**: The standard installer (NSIS). Recommended for most users.
*   **[Tactio-Portable.exe](https://github.com/aralde/tactio/releases)**: No installation required. Just download and run! 🚀

---

## 🛠️ Installation & Setup (For Developers)

### Prerequisites

* **Node.js**: v18 or higher.
* **API Keys**: Get one from [Google Gemini](https://aistudio.google.com/app/apikey), [OpenRouter](https://openrouter.ai/keys), [Groq](https://console.groq.com/keys), or [OpenAI](https://platform.openai.com/api-keys).

### Quick Start

1. **Clone & Install**:

   ```bash
   git clone https://github.com/aralde/tactio.git
   cd tactio
   npm install
   ```

2. **Rebuild Native Modules** (Crucial for `robotjs`):

   ```bash
   npm run rebuild
   ```

3. **Launch Tactio**:

   ```bash
   npm start
   ```

---

## ⚙️ Configuration

Tactio features a sleek built-in **Settings UI**. No `.env` files required!

1. Click the **Gear Icon** in the header.
2. Select your **LLM Provider** and enter your **API Key** (stored securely via Electron's `safeStorage` in `%APPDATA%/tactio/.tactiorc`).
3. Choose your preferred **Model** and manage your **Custom Actions**.

## 📄 License

Released under the **Apache License 2.0**. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

<div align="center">
  <i>Built with ❤️ by <a href="http://github.com/aralde/">aralde</a> to turbocharge your productivity.</i>
</div>
