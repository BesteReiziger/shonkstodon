import { FormattedMessage } from 'react-intl';

import classNames from 'classnames';

import CloseIcon from '@/material-icons/400-24px/close.svg?react';

import { IconButton } from '@/flavours/glitch/components/button';
import type { CollectionLockupProps } from '@/flavours/glitch/features/collections/components/collection_lockup';
import { CollectionLockup } from '@/flavours/glitch/features/collections/components/collection_lockup';

import classes from './collection_preview_card.module.scss';

interface CollectionPreviewCardProps extends CollectionLockupProps {
  onRemove?: () => void;
}

export const CollectionPreviewCard: React.FC<CollectionPreviewCardProps> = ({
  collection,
  onRemove,
  ...otherProps
}) => {
  const removeButton = onRemove && (
    <IconButton
      icon={CloseIcon}
      onClick={onRemove}
      className={classes.removeButton}
    >
      <FormattedMessage id='tag.remove' defaultMessage='Remove' />
    </IconButton>
  );

  return (
    <CollectionLockup
      collection={collection}
      className={classNames(classes.wrapper, 'collection-preview')}
      sideContent={removeButton}
      {...otherProps}
    />
  );
};
