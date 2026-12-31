import React from 'react'
import config from '@ui/config/site'
import { FiGithub } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { useCopyToClipboard } from '@ui/hooks/clipboard/use-copy-to-clipboard'

type DocInfoProps = {
  importStatement: string
  sourcePath: string
  extPath?: 'ui' | 'charts'
}

export const DocInfo: React.FC<DocInfoProps> = ({
  importStatement,
  sourcePath,
  extPath = 'ui',
}) => {
  const copy = useCopyToClipboard()
  const githubRepoUrl =
    config.repoUrl + '/tree/main/packages/' + extPath + '/src'

  return (
    <div className="flex flex-col gap-space-sm my-space-md! p-space-sm bg-ds-elevation-surface-sunken dark:bg-ds-elevation-surface-raised rounded-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-md [&>*]:font-(family-name:--font-code)!">
          <span className="text-ds-body-sm! text-ds-subtle">Import</span>
          <code className="text-ds-body-md text-ds-default border-0! cursor-pointer hover:bg-ds-inverse-hovered/60 py-space-xs px-space-sm rounded-md">
            {importStatement}
          </code>
        </div>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Copy import statement"
          {...copy.getButtonProps({ value: importStatement })}
        />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-md [&>*]:font-(family-name:--font-code)!">
          <span className="text-ds-body-sm! text-ds-subtle">Source</span>
          <a
            href={`${githubRepoUrl}/${sourcePath}`}
            className="flex items-center m-0! gap-space-sm hover:underline! px-space-sm rounded-md"
            target="_blank"
            rel="noreferrer"
          >
            {FiGithub ? <FiGithub /> : null}
            <span className="text-ds-body-md! font-(family-name:--font-code)!">
              {sourcePath}
            </span>
          </a>
        </div>
      </div>
    </div>
  )
}
