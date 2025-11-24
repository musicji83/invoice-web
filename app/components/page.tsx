// 🎯 이 파일이 하는 일: 모든 컴포넌트를 한눈에 볼 수 있는 쇼케이스 페이지예요
// 📝 왜 필요한가요? 개발자가 사용 가능한 컴포넌트를 쉽게 찾고 테스트할 수 있어요
// 🔧 어떻게 작동하나요?
//    1. 모든 shadcn/ui 컴포넌트를 카테고리별로 보여줘요
//    2. 각 컴포넌트의 사용 예시를 제공해요
//    3. 실제 동작을 확인할 수 있어요
// 💡 비유: 가구 전시장처럼, 모든 제품을 한곳에서 볼 수 있어요!

"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"

// UI Components
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

// Icons
import { AlertCircle, Info, CheckCircle, XCircle, Home, Folder, File } from "lucide-react"

export default function ComponentsPage() {
  const [count, setCount] = useState(0)
  const [checked, setChecked] = useState(false)
  const [switchValue, setSwitchValue] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">컴포넌트 쇼케이스</h1>
              <p className="text-muted-foreground mt-2">
                사용 가능한 모든 UI 컴포넌트를 확인하세요
              </p>
            </div>
            <Link href="/">
              <Button variant="outline">홈으로</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="buttons" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-8">
            <TabsTrigger value="buttons">버튼</TabsTrigger>
            <TabsTrigger value="inputs">입력</TabsTrigger>
            <TabsTrigger value="display">표시</TabsTrigger>
            <TabsTrigger value="feedback">피드백</TabsTrigger>
            <TabsTrigger value="forms">폼</TabsTrigger>
            <TabsTrigger value="data">데이터</TabsTrigger>
            <TabsTrigger value="navigation">내비게이션</TabsTrigger>
            <TabsTrigger value="overlay">오버레이</TabsTrigger>
          </TabsList>

          {/* Buttons Tab */}
          <TabsContent value="buttons" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>버튼 컴포넌트</CardTitle>
                <CardDescription>다양한 스타일과 크기의 버튼</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Variants */}
                <div className="space-y-2">
                  <Label>Variants</Label>
                  <div className="flex flex-wrap gap-4">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                  </div>
                </div>

                {/* Sizes */}
                <div className="space-y-2">
                  <Label>Sizes</Label>
                  <div className="flex items-center gap-4">
                    <Button size="sm">Small</Button>
                    <Button size="default">Default</Button>
                    <Button size="lg">Large</Button>
                  </div>
                </div>

                {/* With Icons */}
                <div className="space-y-2">
                  <Label>With Icons</Label>
                  <div className="flex gap-4">
                    <Button onClick={() => toast.success("버튼이 클릭되었습니다!")}>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Success
                    </Button>
                    <Button variant="destructive">
                      <XCircle className="mr-2 h-4 w-4" />
                      Error
                    </Button>
                  </div>
                </div>

                {/* Loading States */}
                <div className="space-y-2">
                  <Label>Loading State</Label>
                  <Button disabled>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-foreground" />
                    Loading...
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inputs Tab */}
          <TabsContent value="inputs" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>입력 컴포넌트</CardTitle>
                <CardDescription>텍스트 입력, 선택, 체크박스 등</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Input */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="email@example.com" />
                </div>

                {/* Textarea */}
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="메시지를 입력하세요..." />
                </div>

                {/* Select */}
                <div className="space-y-2">
                  <Label>Select</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="옵션을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="option1">옵션 1</SelectItem>
                      <SelectItem value="option2">옵션 2</SelectItem>
                      <SelectItem value="option3">옵션 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Display Tab */}
          <TabsContent value="display" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>표시 컴포넌트</CardTitle>
                <CardDescription>카드, 배지, 아바타 등</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Badges */}
                <div className="space-y-2">
                  <Label>Badges</Label>
                  <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge variant="outline">Outline</Badge>
                  </div>
                </div>

                {/* Avatars */}
                <div className="space-y-2">
                  <Label>Avatars</Label>
                  <div className="flex gap-4">
                    <Avatar>
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                {/* Skeleton */}
                <div className="space-y-2">
                  <Label>Skeleton (Loading)</Label>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-4 w-3/5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Feedback Tab */}
          <TabsContent value="feedback" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>피드백 컴포넌트</CardTitle>
                <CardDescription>알림, 토스트, 경고 등</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Alerts */}
                <div className="space-y-4">
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>정보</AlertTitle>
                    <AlertDescription>
                      이것은 정보 메시지입니다.
                    </AlertDescription>
                  </Alert>

                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>오류</AlertTitle>
                    <AlertDescription>
                      문제가 발생했습니다.
                    </AlertDescription>
                  </Alert>
                </div>

                {/* Toast */}
                <div className="space-y-2">
                  <Label>Toast Notifications</Label>
                  <div className="flex gap-2">
                    <Button onClick={() => toast.success("성공!")}>
                      Success Toast
                    </Button>
                    <Button variant="destructive" onClick={() => toast.error("오류!")}>
                      Error Toast
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Forms Tab */}
          <TabsContent value="forms" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>폼 컴포넌트</CardTitle>
                <CardDescription>체크박스, 라디오, 스위치 등</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Checkbox */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={checked}
                    onCheckedChange={(value) => setChecked(value as boolean)}
                  />
                  <Label htmlFor="terms" className="cursor-pointer">
                    약관에 동의합니다
                  </Label>
                </div>

                {/* Radio */}
                <div className="space-y-2">
                  <Label>Radio Group</Label>
                  <RadioGroup defaultValue="option1">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="option1" id="r1" />
                      <Label htmlFor="r1" className="cursor-pointer">옵션 1</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="option2" id="r2" />
                      <Label htmlFor="r2" className="cursor-pointer">옵션 2</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Switch */}
                <div className="flex items-center space-x-2">
                  <Switch
                    id="airplane"
                    checked={switchValue}
                    onCheckedChange={setSwitchValue}
                  />
                  <Label htmlFor="airplane" className="cursor-pointer">
                    알림 받기
                  </Label>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Data Tab */}
          <TabsContent value="data" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>데이터 표시 컴포넌트</CardTitle>
                <CardDescription>테이블, 리스트 등</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>이름</TableHead>
                      <TableHead>이메일</TableHead>
                      <TableHead>역할</TableHead>
                      <TableHead className="text-right">상태</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>김철수</TableCell>
                      <TableCell>kim@example.com</TableCell>
                      <TableCell>개발자</TableCell>
                      <TableCell className="text-right">
                        <Badge>활성</Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>이영희</TableCell>
                      <TableCell>lee@example.com</TableCell>
                      <TableCell>디자이너</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="secondary">대기</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Navigation Tab */}
          <TabsContent value="navigation" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>내비게이션 컴포넌트</CardTitle>
                <CardDescription>Breadcrumb, Tabs 등</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Breadcrumb */}
                <div className="space-y-2">
                  <Label>Breadcrumb</Label>
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink href="/">
                          <Home className="h-4 w-4" />
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink href="/components">Components</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>현재 페이지</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>

                {/* Separator */}
                <Separator />

                {/* Tabs Example */}
                <div className="space-y-2">
                  <Label>Tabs</Label>
                  <Tabs defaultValue="tab1">
                    <TabsList>
                      <TabsTrigger value="tab1">탭 1</TabsTrigger>
                      <TabsTrigger value="tab2">탭 2</TabsTrigger>
                      <TabsTrigger value="tab3">탭 3</TabsTrigger>
                    </TabsList>
                    <TabsContent value="tab1" className="mt-4">
                      <p className="text-sm text-muted-foreground">탭 1 의 내용입니다.</p>
                    </TabsContent>
                    <TabsContent value="tab2" className="mt-4">
                      <p className="text-sm text-muted-foreground">탭 2의 내용입니다.</p>
                    </TabsContent>
                    <TabsContent value="tab3" className="mt-4">
                      <p className="text-sm text-muted-foreground">탭 3의 내용입니다.</p>
                    </TabsContent>
                  </Tabs>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Overlay Tab */}
          <TabsContent value="overlay" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>오버레이 컴포넌트</CardTitle>
                <CardDescription>Dialog, Tooltip 등</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Dialog */}
                <div className="space-y-2">
                  <Label>Dialog</Label>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>Dialog 열기</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>대화상자 제목</DialogTitle>
                        <DialogDescription>
                          여기에 대화상자의 내용이 들어갑니다.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <p className="text-sm">대화상자의 본문 내용입니다.</p>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Tooltip */}
                <div className="space-y-2">
                  <Label>Tooltip</Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline">호버해보세요</Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>툴팁 내용입니다!</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
