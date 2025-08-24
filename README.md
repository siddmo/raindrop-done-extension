# Raindrop Done Extension

A Chrome extension that adds "done" functionality to Raindrop.io bookmarks, allowing you to mark bookmarks as completed and track your reading progress.

## Features

- ✅ **Mark as Done**: Add a checkmark button to mark bookmarks as completed
- 🎯 **Visual Indicators**: Completed bookmarks are styled with strikethrough text and reduced opacity
- 🔍 **Filter Options**: Show all bookmarks or only remaining (unfinished) ones
- 💾 **Persistent Storage**: Your completion status is saved locally
- 🎨 **Native Integration**: Seamlessly integrates with Raindrop.io's existing design

## Installation

### From Chrome Web Store
*Coming soon - the extension will be published to the Chrome Web Store*

### Manual Installation (Developer Mode)

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the extension folder
5. Navigate to [app.raindrop.io](https://app.raindrop.io) and start using the extension!

## How to Use

1. **Mark Bookmarks as Done**: 
   - Visit your Raindrop.io dashboard
   - You'll see a new circular checkmark button on each bookmark
   - Click it to mark the bookmark as completed

2. **Filter Bookmarks**:
   - Use the "All" and "Remaining" filter buttons in the header
   - Focus on unfinished items by using "Remaining" view
   - Or use the extension popup to quickly switch views

3. **Track Progress**:
   - Click the extension icon in the toolbar to see your completion statistics
   - View total bookmarks, completed count, and remaining items

## Screenshots

### Bookmark with Done Button
The extension adds a checkmark button to each bookmark in your Raindrop.io interface.

### Completed Bookmark
Completed bookmarks show a filled checkmark and strikethrough text styling.

### Filter Controls
Filter buttons let you view all bookmarks or only remaining (unfinished) ones.

### Extension Popup
The popup shows your reading statistics and quick actions.

## Privacy & Permissions

This extension:
- Only works on `app.raindrop.io` 
- Stores completion data locally in your browser
- Does not send any data to external servers
- Does not access or modify your Raindrop.io account data

Required permissions:
- `activeTab`: To interact with the Raindrop.io page
- `storage`: To save your bookmark completion status locally
- `host_permissions`: Limited to `app.raindrop.io` only

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Framework**: Vanilla JavaScript (no dependencies)
- **Storage**: Chrome local storage API
- **Compatibility**: Chrome 88+ and Chromium-based browsers

## Development

### Project Structure
```
raindrop-done-extension/
├── manifest.json          # Extension configuration
├── background.js          # Service worker for storage
├── content.js            # Main functionality injected into Raindrop
├── content.css           # Styling for done buttons and completed items
├── popup.html            # Extension popup interface
├── popup.js              # Popup functionality
├── icons/                # Extension icons (16px, 48px, 128px)
└── README.md             # This file
```

### Local Development

1. Clone the repository
2. Make your changes to the source files
3. Go to `chrome://extensions/` and click the refresh icon on the extension card
4. Refresh the Raindrop.io page to see your changes

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly on Raindrop.io
5. Submit a pull request

## Changelog

### Version 1.0.0
- Initial release
- Mark bookmarks as done with checkmark button
- Filter completed/all bookmarks
- Extension popup with statistics
- Native integration with Raindrop.io design

## Support

If you encounter any issues or have feature requests:
1. Check the existing GitHub issues
2. Create a new issue with detailed information
3. Include your Chrome version and any error messages

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Thanks to the Raindrop.io team for creating an excellent bookmark manager
- Icon design inspired by Raindrop.io's visual style
- Built with ❤️ for the productivity community
