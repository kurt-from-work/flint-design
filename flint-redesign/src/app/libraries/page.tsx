'use client'

import { IconSearch, IconPlus, IconFolderOpen, IconFileText, IconPhoto, IconVideo, IconFile } from '@tabler/icons-react'

const libraryItems = [
  { id: '1', name: 'Physics Curriculum Guide', type: 'document', size: '2.4 MB', modified: '2 days ago' },
  { id: '2', name: 'Lab Safety Poster', type: 'image', size: '1.1 MB', modified: '1 week ago' },
  { id: '3', name: 'Newton\'s Laws Video', type: 'video', size: '45 MB', modified: '2 weeks ago' },
  { id: '4', name: 'Student Worksheets', type: 'folder', items: 12, modified: '3 days ago' },
  { id: '5', name: 'Assessment Templates', type: 'folder', items: 8, modified: '1 week ago' },
  { id: '6', name: 'Lesson Plans Archive', type: 'folder', items: 24, modified: '1 month ago' },
]

const getIcon = (type: string) => {
  switch (type) {
    case 'folder': return IconFolderOpen
    case 'document': return IconFileText
    case 'image': return IconPhoto
    case 'video': return IconVideo
    default: return IconFile
  }
}

const getIconColor = (type: string) => {
  switch (type) {
    case 'folder': return 'orange'
    case 'document': return 'blue'
    case 'image': return 'pink'
    case 'video': return 'purple'
    default: return 'gray'
  }
}

export default function LibrariesPage() {
  return (
    <div className="libraries-page">
      <div className="page-header">
        <h1>Libraries</h1>
        <div className="header-actions">
          <div className="search-box">
            <IconSearch size={16} />
            <input type="text" placeholder="Search files..." />
          </div>
          <button className="btn-upload">
            <IconPlus size={18} />
            Upload
          </button>
        </div>
      </div>

      {/* Quick Access */}
      <div className="section">
        <h3>Quick access</h3>
        <div className="items-grid">
          {libraryItems.slice(0, 4).map((item) => {
            const Icon = getIcon(item.type)
            return (
              <div key={item.id} className={`item-card ${getIconColor(item.type)}`}>
                <div className="item-icon">
                  <Icon size={24} />
                </div>
                <div className="item-name">{item.name}</div>
                <div className="item-meta">
                  {item.type === 'folder' ? `${item.items} items` : item.size}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* All Files */}
      <div className="section">
        <h3>All files</h3>
        <div className="files-list">
          {libraryItems.map((item) => {
            const Icon = getIcon(item.type)
            return (
              <div key={item.id} className="file-row">
                <div className={`file-icon ${getIconColor(item.type)}`}>
                  <Icon size={20} />
                </div>
                <div className="file-name">{item.name}</div>
                <div className="file-meta">
                  {item.type === 'folder' ? `${item.items} items` : item.size}
                </div>
                <div className="file-modified">{item.modified}</div>
              </div>
            )
          })}
        </div>
      </div>

      <style jsx>{`
        .libraries-page {
          padding: 24px;
          max-width: var(--content-max-width);
          margin: 0 auto;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .page-header h1 {
          font-family: 'GT Super Display', Georgia, serif;
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }

        .header-actions {
          display: flex;
          gap: 12px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-md);
          background: var(--paper);
          color: var(--text-muted);
        }

        .search-box input {
          border: none;
          background: transparent;
          font-size: 14px;
          color: var(--text-primary);
          outline: none;
          width: 180px;
        }

        .search-box input::placeholder {
          color: var(--text-muted);
        }

        .btn-upload {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border: none;
          border-radius: var(--radius-md);
          background: var(--primary-orange);
          color: white;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 100ms ease;
        }

        .btn-upload:hover {
          background: var(--primary-hover);
        }

        .section {
          margin-bottom: 32px;
        }

        .section h3 {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-secondary);
          margin: 0 0 16px 0;
        }

        .items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 12px;
        }

        .item-card {
          padding: 16px;
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 100ms ease;
        }

        .item-card:hover {
          border-color: var(--border-medium);
          box-shadow: var(--shadow-sm);
        }

        .item-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }

        .item-card.orange .item-icon { background: var(--activity-orange); color: var(--activity-orange-text); }
        .item-card.blue .item-icon { background: var(--activity-blue); color: var(--activity-blue-text); }
        .item-card.pink .item-icon { background: var(--activity-pink); color: var(--activity-pink-text); }
        .item-card.purple .item-icon { background: var(--activity-purple); color: var(--activity-purple-text); }

        .item-name {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 4px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .item-meta {
          font-size: 12px;
          color: var(--text-muted);
        }

        .files-list {
          background: var(--paper);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .file-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-light);
          cursor: pointer;
          transition: background 100ms ease;
        }

        .file-row:last-child {
          border-bottom: none;
        }

        .file-row:hover {
          background: var(--hover-bg);
        }

        .file-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .file-icon.orange { background: var(--activity-orange); color: var(--activity-orange-text); }
        .file-icon.blue { background: var(--activity-blue); color: var(--activity-blue-text); }
        .file-icon.pink { background: var(--activity-pink); color: var(--activity-pink-text); }
        .file-icon.purple { background: var(--activity-purple); color: var(--activity-purple-text); }

        .file-name {
          flex: 1;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
        }

        .file-meta {
          font-size: 13px;
          color: var(--text-muted);
          width: 80px;
        }

        .file-modified {
          font-size: 13px;
          color: var(--text-muted);
          width: 100px;
          text-align: right;
        }

        @media (max-width: 640px) {
          .items-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .file-meta, .file-modified {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
