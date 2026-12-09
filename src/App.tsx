import { lazy, Suspense } from 'react'
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined'
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import WidgetsOutlinedIcon from '@mui/icons-material/WidgetsOutlined'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Skeleton from '@mui/material/Skeleton'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'

import { AppIconButton } from '@/components/AppIconButton'
import { NotFoundState } from '@/components/NotFoundState'
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary'
import { ItemListPage } from '@/pages/ItemListPage'
import { useColorMode } from '@/theme/ColorModeContext'

// 最初に開く出品一覧だけを先に読み、残りは開いたときに取得する。
// 1 本にまとめると、効果検証の統計処理まで一覧の表示前に読むことになる
const CheckoutWalletPage = lazy(() =>
  import('@/pages/CheckoutWalletPage').then((m) => ({ default: m.CheckoutWalletPage }))
)
const ComponentCatalogPage = lazy(() =>
  import('@/pages/ComponentCatalogPage').then((m) => ({ default: m.ComponentCatalogPage }))
)
const EffectLabPage = lazy(() =>
  import('@/pages/EffectLabPage').then((m) => ({ default: m.EffectLabPage }))
)
const ItemDetailPage = lazy(() =>
  import('@/pages/ItemDetailPage').then((m) => ({ default: m.ItemDetailPage }))
)
const MyPage = lazy(() =>
  import('@/pages/MyPage').then((m) => ({ default: m.MyPage }))
)
const SellPage = lazy(() =>
  import('@/pages/SellPage').then((m) => ({ default: m.SellPage }))
)

/** 画面のコードを取得している間の骨組み。白紙にしない */
const RouteFallback = () => (
  <Container
    maxWidth="lg"
    role="status"
    aria-label="読み込み中"
    aria-busy="true"
    sx={{ py: { xs: 3, sm: 5 } }}
  >
    <Skeleton variant="text" width="30%" sx={{ fontSize: '2rem' }} />
    <Skeleton variant="rounded" height={160} sx={{ mt: 2 }} />
    <Skeleton variant="rounded" height={120} sx={{ mt: 2 }} />
  </Container>
)

const Header = () => {
  const { mode, toggle } = useColorMode()
  const isLight = mode === 'light'

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: isLight ? 'primary.main' : 'background.paper',
        color: isLight ? 'primary.contrastText' : 'text.primary',
        borderBottom: isLight ? 'none' : '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar disableGutters sx={{ px: { xs: 2, sm: 3 } }}>
        <Container
          maxWidth="lg"
          disableGutters
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
        >
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              color: 'inherit',
              textDecoration: 'none',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              // 狭い幅でハイフンの位置で 2 行に割れるのを防ぐ
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            kaze-ec
          </Typography>
          <Chip
            label="DEMO"
            size="small"
            sx={{
              // 12px 未満は使わない（DS ルール T01、例外なし）。
              // 高さも文字に合わせて広げる
              height: 22,
              fontSize: 12,
              fontWeight: 700,
              bgcolor: isLight ? 'rgba(255,255,255,0.18)' : 'action.selected',
              color: 'inherit',
            }}
          />
          <Box sx={{ flexGrow: 1 }} />
          {/* 出品を思い立つのは「買い物をしている最中」が主なので、
              どの画面からも 1 タップで入れる（design/journey-map.md §3） */}
          <Button
            component={Link}
            to="/sell"
            size="small"
            startIcon={<AddCircleOutlineOutlinedIcon />}
            sx={{
              color: 'inherit',
              fontWeight: 700,
              mr: 0.5,
              display: { xs: 'none', sm: 'inline-flex' },
            }}
          >
            出品
          </Button>
          <AppIconButton
            tooltip="出品する"
            aria-label="出品する"
            color="inherit"
            component={Link}
            to="/sell"
            sx={{ display: { xs: 'inline-flex', sm: 'none' } }}
          >
            <AddCircleOutlineOutlinedIcon />
          </AppIconButton>
          <AppIconButton
            tooltip="マイページ（購入履歴・出品管理）"
            aria-label="マイページを開く"
            color="inherit"
            component={Link}
            to="/mypage"
          >
            <PersonOutlineOutlinedIcon />
          </AppIconButton>
          <AppIconButton
            tooltip="コンポーネントカタログ（kaze MCP から生成）"
            aria-label="コンポーネントカタログを開く"
            color="inherit"
            component={Link}
            to="/components"
          >
            <WidgetsOutlinedIcon />
          </AppIconButton>
          <AppIconButton
            tooltip={isLight ? 'ダークモードに切り替え' : 'ライトモードに切り替え'}
            aria-label="配色モードを切り替え"
            color="inherit"
            onClick={toggle}
          >
            {isLight ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
          </AppIconButton>
        </Container>
      </Toolbar>
    </AppBar>
  )
}

export const App = () => {
  const { pathname } = useLocation()

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />
      {/* 画面コードの取得に失敗しても、ヘッダーは残して再試行できるようにする */}
      <RouteErrorBoundary resetKey={pathname}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<ItemListPage />} />
            <Route path="/items/:id" element={<ItemDetailPage />} />
            <Route path="/checkout/:id" element={<CheckoutWalletPage />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/sell" element={<SellPage />} />
            <Route path="/components" element={<ComponentCatalogPage />} />
            <Route path="/effect-lab" element={<EffectLabPage />} />
            {/* どの経路にも当たらないとき、ヘッダーだけの白い画面にしない */}
            <Route path="*" element={<NotFoundState />} />
          </Routes>
        </Suspense>
      </RouteErrorBoundary>
    </Box>
  )
}
