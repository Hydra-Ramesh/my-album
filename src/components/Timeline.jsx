import React from 'react';
import { VirtuosoGrid } from 'react-virtuoso';
import MemoryCard from './MemoryCard';

const Timeline = ({ memories, onMemoryClick, headerContent }) => {
    return (
        <div style={{ flex: 1, width: '100%', height: '100%' }}>
            <VirtuosoGrid
                style={{ height: '100%' }}
                totalCount={memories.length}
                components={{
                    Header: () => <div style={{ width: '100%', paddingBottom: '2rem' }}>{headerContent}</div>,
                    List: React.forwardRef(({ style, children, ...props }, ref) => (
                        <div
                            ref={ref}
                            {...props}
                            style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                justifyContent: 'center',
                                ...style,
                            }}
                        >
                            {children}
                        </div>
                    )),
                    Item: ({ children, ...props }) => (
                        <div
                            {...props}
                            style={{
                                padding: '10px',
                                width: '33%', // Default to 3 columns
                                minWidth: '300px',
                                maxWidth: '450px',
                                flex: '1 0 auto',
                                display: 'flex',
                                justifyContent: 'center'
                            }}
                        >
                            {children}
                        </div>
                    )
                }}
                itemContent={(index) => (
                    <div style={{ width: '100%', height: '450px' }}>
                        <MemoryCard
                            memory={memories[index]}
                            onClick={onMemoryClick}
                            style={{ width: '100%', height: '100%' }}
                            hasNext={index < memories.length - 1}
                        />
                    </div>
                )}
            />
        </div>
    );
};

export default Timeline;
