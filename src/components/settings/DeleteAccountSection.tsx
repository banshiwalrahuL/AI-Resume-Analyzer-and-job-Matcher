import { useState } from 'react'
import { useNavigate } from 'react-router'
import { GlassButton, GlassInput, GlassModal } from '@/components/glass'
import { FormStatus } from '@/components/ui/FormStatus'
import { useDeleteAccountMutation } from '@/queries/settings'
import { paths } from '@/routes/paths'
import { DELETE_CONFIRMATION_WORD } from '@/schemas/settings'
import { useAuthStore } from '@/store/auth.store'
import { describeApiError } from '@/utils/errorMessage'
import { SettingsSection } from './SettingsSection'

export function DeleteAccountSection() {
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const del = useDeleteAccountMutation()
  const clearSession = useAuthStore((s) => s.clearSession)
  const navigate = useNavigate()

  const close = () => {
    setOpen(false)
    setTyped('')
    del.reset()
  }

  const confirm = () =>
    del.mutate(undefined, {
      onSuccess: () => {
        clearSession()
        navigate(paths.landing, { replace: true })
      },
    })

  return (
    <SettingsSection danger title="Delete account" description="Permanently delete your account and all of your data. This cannot be undone.">
      <GlassButton variant="danger" onClick={() => setOpen(true)}>
        Delete my account
      </GlassButton>
      <GlassModal
        open={open}
        onClose={close}
        size="sm"
        title="Delete your account?"
        description="Your profile, resumes, analyses and applications will be permanently removed."
        footer={
          <>
            <GlassButton variant="ghost" onClick={close}>
              Cancel
            </GlassButton>
            <GlassButton variant="danger" disabled={typed !== DELETE_CONFIRMATION_WORD} loading={del.isPending} onClick={confirm}>
              Delete account
            </GlassButton>
          </>
        }
      >
        <div className="space-y-4">
          {del.isError && <FormStatus tone="error">{describeApiError(del.error)}</FormStatus>}
          <GlassInput label={`Type ${DELETE_CONFIRMATION_WORD} to confirm`} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" />
        </div>
      </GlassModal>
    </SettingsSection>
  )
}
