import { Component, type ReactNode } from 'react'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

const TITLE = '画面を読み込めませんでした'
const DESCRIPTION =
  '通信が不安定な可能性があります。接続を確認してから、もう一度お試しください。'
const RETRY_LABEL = '再読み込み'

interface RouteErrorBoundaryProps {
  children: ReactNode
  /** 経路（pathname）を渡す。別の画面へ移動したら失敗状態を解除する */
  resetKey: string
}

interface RouteErrorBoundaryState {
  hasError: boolean
}

/**
 * 画面コードの取得・描画の失敗を受け止める境界。
 *
 * 画面を遅延読み込みにすると、一覧を開いた後に通信が切れた状態で詳細へ
 * 移動したとき、コードの取得が失敗する。Suspense は待ち時間しか扱わない
 * ため、境界が無いとヘッダーごと白紙になる。
 *
 * 失敗を捕まえられるのはクラスコンポーネントだけなので、ここだけ class
 */
export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true }
  }

  componentDidUpdate(prevProps: RouteErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false })
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <Container
        maxWidth="sm"
        role="alert"
        sx={{ py: { xs: 6, sm: 10 }, textAlign: 'center' }}
      >
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          {TITLE}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
          {DESCRIPTION}
        </Typography>
        <Button variant="contained" onClick={() => window.location.reload()}>
          {RETRY_LABEL}
        </Button>
      </Container>
    )
  }
}
