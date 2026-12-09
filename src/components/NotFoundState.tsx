import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { Link, useNavigate } from 'react-router-dom'

const DEFAULT_TITLE = 'ページが見つかりません'
const DEFAULT_DESCRIPTION =
  'お探しのページは存在しないか、移動された可能性があります。URL をご確認ください。'
const BACK_LABEL = '前のページに戻る'
const HOME_LABEL = '出品一覧へ'

/**
 * kaze の NotFoundView 仕様（get_component('notFoundView')）から再生成。
 * Link / useNavigate を使うため、Router の内側で描画すること。
 * kaze-ux 側の実装は import せず、契約（「前のページに戻る」と
 * 「ホームに戻る」の 2 つの出口を必ず出す）だけを見て書き直している。
 *
 * 仕様との差分: 見出しを「404」の数字ではなく文で出す。
 * 存在しない商品 ID のように、URL の形は正しいが対象が無い場合にも
 * 使うため、何が無いのかを見出しで言えるようにした
 */
export interface NotFoundStateProps {
  /** 何が見つからないのか。画面の h1 になる */
  title?: string
  /** 起きたことと、次に取れる行動 */
  description?: string
  /** 「ホーム」側の出口 */
  homePath?: string
  homeLabel?: string
}

export const NotFoundState = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  homePath = '/',
  homeLabel = HOME_LABEL,
}: NotFoundStateProps) => {
  const navigate = useNavigate()

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, sm: 10 } }}>
      <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 1.5 }}>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        {description}
      </Typography>
      <Box
        sx={{
          display: 'flex',
          gap: 1.5,
          flexDirection: { xs: 'column', sm: 'row' },
        }}
      >
        <Button variant="contained" component={Link} to={homePath}>
          {homeLabel}
        </Button>
        <Button
          variant="outlined"
          startIcon={<ArrowBackOutlinedIcon />}
          onClick={() => navigate(-1)}
        >
          {BACK_LABEL}
        </Button>
      </Box>
    </Container>
  )
}
