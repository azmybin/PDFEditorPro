# Telegram Notification Setup Guide

## Get Telegram Bot Token & Chat ID

### Step 1: Create a Telegram Bot

1. Open Telegram and search for **@BotFather**
2. Start a chat and send `/newbot`
3. Follow the prompts:
   - Choose a name for your bot (e.g., "PDFEdit Pro Notifications")
   - Choose a username for your bot (e.g., "pdfedit_pro_bot")
4. BotFather will give you a **BOT TOKEN** - save this!

Example:
```
HTTP API Token: 1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
```

### Step 2: Get Your Chat ID

1. Search for **@userinfobot** in Telegram
2. Start a chat and send `/start`
3. It will reply with your **Chat ID** - save this!

Example:
```
Your user ID is 123456789
```

### Step 3: Start a Chat with Your Bot

1. Find your bot by the username you created
2. Start a chat and send `/start`
3. This allows the bot to send you messages

### Step 4: Add to Vercel Environment Variables

Go to Vercel Dashboard → Your Project → Settings → Environment Variables

Add these:
- `TELEGRAM_BOT_TOKEN` = (your bot token from Step 1)
- `TELEGRAM_CHAT_ID` = (your chat ID from Step 2)

### Step 5: Test

Once deployed, when someone posts a comment, you'll get a Telegram message like:

```
📬 New Comment on PDFEdit Pro!

Author: John Doe
Date: Mar 29, 2026 at 1:30 PM

Comment:
This PDF editor is amazing!

---
Manage: https://your-domain.com/admin/comments
```

---

## Troubleshooting

### Not receiving notifications?

1. Make sure you started a chat with your bot
2. Check that BOT_TOKEN and CHAT_ID are correct
3. Check Vercel Function logs for errors

### Bot token not working?

Regenerate the token in BotFather:
1. Message @BotFather
2. Send `/token`
3. Select your bot
4. Use the new token

---

## Privacy Notes

- Bot only sends notifications to YOUR chat ID
- Bot cannot read your messages (send-only)
- Token is stored securely in Vercel environment variables
- Never share your bot token publicly
