package routes

import (
	"context"

	"github.com/gin-gonic/gin"
)

// codexWireEffectivePinKey 是部署原件在网关链路上固定 codex-wire 生效快照时
// 使用的 context key 占位。原件中的解析结果（CodexWireEffectiveSnapshot）由
// codex-wire 子系统计算，该子系统尚未恢复（R5 批次）。
type codexWireEffectivePinKey struct{}

// codexWireEffectiveSnapshot 对应原件 service.CodexWireEffectiveSnapshot：
// 单个请求在链路上固定的 codex-wire 生效取值。
type codexWireEffectiveSnapshot struct{}

// pinCodexWireEffective 与部署原件 RegisterGatewayRoutes 内的闭包保持一致：
// 在 apiKeyAuth 之后把本次请求的 codex-wire 生效快照固定到请求 context，
// 下游读取时不再重复解析。原件在快照缺失时才写入（已有则原样返回）。
// codex-wire 内部解析与下游分支尚未恢复，这里保留注册位置、链路形状与
// 未配置场景下的可观察行为；差异记录在恢复缺口表中。
func pinCodexWireEffective(c *gin.Context) {
	if c.Request != nil {
		ctx := c.Request.Context()
		if ctx.Value(codexWireEffectivePinKey{}) == nil {
			ctx = context.WithValue(ctx, codexWireEffectivePinKey{}, codexWireEffectiveSnapshot{})
			c.Request = c.Request.WithContext(ctx)
		}
	}
	c.Next()
}
