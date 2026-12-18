import React from 'react'
import './MediaPlaceholder.scss'

interface MediaPlaceholderProps {
    label: string
    description?: string
    src?: string
    alt?: string
    aspectRatio?: '16 / 9' | '4 / 3' | '1 / 1' | '9 / 16'
    type?: 'image' | 'video'
    className?: string
    autoPlay?: boolean
    muted?: boolean
    loop?: boolean
    controls?: boolean
}

const MediaPlaceholder: React.FC<MediaPlaceholderProps> = ({
    label,
    description,
    src,
    alt = '',
    aspectRatio = '16 / 9',
    type = 'image',
    className = '',
    autoPlay = false,
    muted = false,
    loop = false,
    controls = true,
}) => {
    const style = { '--media-aspect-ratio': aspectRatio } as React.CSSProperties

    return (
        <figure
            className={`media-placeholder ${className}`.trim()}
            style={style}
        >
            <div className="media-placeholder__frame">
                {src && type === 'video' ? (
                    <video
                        className="media-placeholder__video"
                        src={src}
                        autoPlay={autoPlay}
                        muted={muted}
                        loop={loop}
                        controls={controls}
                        playsInline
                        preload="metadata"
                        aria-label={alt || label}
                    />
                ) : src ? (
                    <img
                        className="media-placeholder__image"
                        src={src}
                        alt={alt}
                        loading="lazy"
                    />
                ) : (
                    <div
                        className="media-placeholder__empty"
                        role="img"
                        aria-label={`${label} media placeholder`}
                    >
                        <span className="paragraph__300--medium">
                            Media placeholder
                        </span>
                        <strong className="heading__300--bold">{label}</strong>
                        {description && (
                            <span className="paragraph__200--regular">
                                {description}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </figure>
    )
}

export default MediaPlaceholder
