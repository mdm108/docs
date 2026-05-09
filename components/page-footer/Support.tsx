import { PeopleIcon, CommentDiscussionIcon, PaperAirplaneIcon } from '@primer/octicons-react'

import { useTranslation } from 'components/hooks/useTranslation'
import { useMainContext } from 'components/context/MainContext'

const TELEGRAM_CHANNEL_URL = process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL_URL || 'https://t.me/github'

export const Support = () => {
  const { t } = useTranslation('support')
  const { communityRedirect } = useMainContext()

  return (
    <div>
      <h2 className="mb-3 f4">{t`still_need_help`}</h2>
      <div className="mb-2">
        <a
          id="ask-community"
          href={communityRedirect.href || 'https://github.com/orgs/community/discussions'}
          className="Link—secondary text-bold"
        >
          <PeopleIcon size="small" className="octicon mr-1" />
          {Object.keys(communityRedirect).length === 0 ? t`ask_community` : communityRedirect.name}
        </a>
      </div>
      <div className="mb-2">
        <a
          id="contact-us"
          href="https://support.github.com/contact"
          className="Link—secondary text-bold"
        >
          <CommentDiscussionIcon size="small" className="octicon mr-1" />
          {t`contact_support`}
        </a>
      </div>
      <div>
        <a
          id="join-telegram-channel"
          href={TELEGRAM_CHANNEL_URL}
          className="Link—secondary text-bold"
          target="_blank"
          rel="noopener noreferrer"
        >
          <PaperAirplaneIcon size="small" className="octicon mr-1" />
          {t`join_telegram_channel`}
        </a>
      </div>
    </div>
  )
}
