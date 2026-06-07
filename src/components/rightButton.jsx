import CornerButtonGroup from './cornerButtonGroup';

function RightCornerButton({ onSelect }) {
    return (
        <CornerButtonGroup
            onSelect={onSelect}
            buttons={[
                { id: 'projects', className: 'top-right', label: 'Projects' },
                { id: 'experience', className: 'bottom-right', label: 'Experience' },
            ]}
        />
    );
}

export default RightCornerButton;