'use client'

import { moveApplicationStage } from '@/app/actions/applications'
import { STAGES, STAGE_LABELS } from '@/lib/stages'
import { inputClassName } from '@/lib/ui'

export function StageSelect({
  applicationId,
  stage,
  className,
}: {
  applicationId: string
  stage: string
  className?: string
}) {
  const selectId = `stage-select-${applicationId}`

  return (
    <form action={moveApplicationStage} className={className}>
      <input type="hidden" name="id" value={applicationId} />
      <label htmlFor={selectId} className="sr-only">
        Move to stage
      </label>
      <select
        id={selectId}
        name="stage"
        defaultValue={stage}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
        className={`${inputClassName} h-8 text-xs`}
      >
        {STAGES.map((option) => (
          <option key={option} value={option}>
            {STAGE_LABELS[option]}
          </option>
        ))}
      </select>
    </form>
  )
}
